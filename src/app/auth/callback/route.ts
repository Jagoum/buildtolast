import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  // if "next" is in param, use it as the redirect URL
  const next = searchParams.get('next') ?? '/'

  if (code) {
    const supabase = createClient()
    const { error } = await supabase.auth.exchangeCodeForSession(code)
    if (error) {
      console.error('Error exchanging code for session:', error);
      return NextResponse.redirect(`${origin}/auth/auth-code-error?error_description=${error.message || 'unknown_error'}`);
    }
    
    const { data: { user }, error: getUserError } = await supabase.auth.getUser();
    if (getUserError) {
      console.error('Error getting user after session exchange:', getUserError);
      return NextResponse.redirect(`${origin}/auth/auth-code-error?error_description=${getUserError.message || 'unknown_user_error'}`);
    }

    if (user?.user_metadata?.role === 'author') {
      return NextResponse.redirect(`${origin}/dashboard/author`);
    } else {
      return NextResponse.redirect(`${origin}/dashboard/reader`);
    }
  }

  // return the user to an error page with instructions
  return NextResponse.redirect(`${origin}/auth/auth-code-error`)
}