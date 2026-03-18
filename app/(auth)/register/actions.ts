'use server'

import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'
import { createServerClient } from '@supabase/ssr'
import { cookies } from 'next/headers'
import { Database } from '@/types/database'

export async function register(formData: FormData) {
  const cookieStore = await cookies()
  
  // Use service role for database writes since RLS prevents unauthenticated inserts
  const supabaseAdmin = createServerClient<any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!, // WARNING: Requires this env var to bypass RLS
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) { /* Ignored in server component */ },
      },
    }
  )

  const supabaseAuth = createServerClient<any>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() { return cookieStore.getAll() },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          )
        },
      },
    }
  )

  const companyName = formData.get('companyName') as string
  const taxId = formData.get('taxId') as string
  const fullName = formData.get('fullName') as string
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  // 1. Create the tenant company
  const { data: company, error: companyError } = await supabaseAdmin
    .from('companies')
    .insert({
      name: companyName,
      tax_id: taxId,
      plan: 'starter'
    })
    .select()
    .single()

  if (companyError || !company) {
    console.error("[AUTH] Company creation failed:", companyError)
    return redirect(`/register?error=${encodeURIComponent(companyError?.message || 'Could not create company')}`)
  }

  // 2. Sign up the user in Supabase Auth
  const { data: authData, error: signUpError } = await supabaseAuth.auth.signUp({
    email,
    password,
  })

  if (signUpError || !authData.user) {
    console.error("[AUTH] User creation failed:", signUpError)
    // Rollback the company creation if user signup fails
    if (company?.id) {
      await supabaseAdmin.from('companies').delete().eq('id', company.id)
    }
    return redirect(`/register?error=${encodeURIComponent(signUpError?.message || 'Could not create user account')}`)
  }

  // 3. Link user to company in our custom users table with 'admin' role
  const { error: userProfileError } = await supabaseAdmin
    .from('users')
    .insert({
      id: authData.user.id,
      company_id: company.id,
      email,
      full_name: fullName,
      role: 'admin'
    })

  if (userProfileError) {
    console.error("[AUTH] Profile link failed:", userProfileError)
    return redirect(`/register?error=${encodeURIComponent(userProfileError?.message || 'Profile link failed')}`)
  }

  revalidatePath('/', 'layout')
  // Send them to the onboarding wizard
  redirect('/onboarding')
}
