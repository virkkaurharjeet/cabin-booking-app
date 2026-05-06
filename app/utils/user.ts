import { cookies } from 'next/headers';

export async function isUserLoggedIn(){
    const cookieStore = await cookies();
    const loggedIn = cookieStore.get('access_token')?.value;

    return loggedIn ? true : false;
}
export async function getUserId(): Promise<string>{
    const cookieStore = await cookies();
    const userId = cookieStore.get('user_id')?.value;

    return userId || '';
}