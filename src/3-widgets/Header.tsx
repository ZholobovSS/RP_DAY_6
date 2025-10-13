import { AppBar, Box, Link, Toolbar, Typography } from '@mui/material';
import type { FC } from 'react';

export const Header: FC = () => {
    return (
        <AppBar
            position="static"
            color="default"
            elevation={0}
            sx={{ borderBottom: (theme) => `1px solid ${theme.palette.divider}` }}
        >
            <Toolbar>
                <Link href={'/'} variant="button">
                    <Typography variant="h6" component="h6">
                        Home
                    </Typography>
                </Link>

                <Box component="nav" sx={{ ml: 'auto' }}>
                    <Link href="/profile" sx={{ mx: 1 }}>
                        Профиль
                    </Link>

                    <Link href="/signUp" sx={{ mx: 1 }}>
                        SignUp
                    </Link>

                    <Link href="/signIn" sx={{ mx: 1 }}>
                        SignIn
                    </Link>

                    <Link href="/signOut" sx={{ mx: 1 }}>
                        SignOut
                    </Link>
                </Box>
            </Toolbar>
        </AppBar>
    );
};
