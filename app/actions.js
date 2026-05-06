// app/actions.js
'use server';
import { cookies } from 'next/headers';

export async function deleteAccessToken() {
  const cookieStore = await cookies();
  cookieStore.delete('access_token');
  cookieStore.delete('refresh_token');
}
