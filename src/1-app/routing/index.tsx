import { Main } from '@/2-pages/Main/ui';
import { createBrowserRouter } from 'react-router';
import { NotFoundPage } from '@/2-pages/NotFound';
import { ProfilePage } from '@/2-pages/Profile';
import { SignUpPage } from '@/2-pages/SignUp';
import { App } from '../App';
import { SignInPage } from '@/2-pages/SignIn';
import { SignOutPage } from '@/2-pages/SignOut';

export const router = createBrowserRouter([
    {
        path: '/',
        element: <App />,
        children: [
            {
                index: true,
                element: <Main />,
            },
            {
                path: 'profile',
                element: <ProfilePage />,
            },
            {
                path: 'signUp',
                element: <SignUpPage />,
            },
            {
                path: 'signIn',
                element: <SignInPage />,
            },
            {
                path: 'signOut',
                element: <SignOutPage />,
            },
            {
                path: '*',
                element: <NotFoundPage />,
            },
        ],
    },
]);
