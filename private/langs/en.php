<?php
return [
    'base' => [
        'username' => 'User',
        'avatar' => '/public/global/img/avatar.svg',
        'avatar_alt' => 'Profile image',
        'background' => '/public/global/img/background.svg',
        'background_alt' => 'Background image',
        'search' => '/public/global/img/search.gif',
        'search_alt' => 'Search animation',
        'anywhere' => 'You’ve reached the end',
    ],
    'login' => [
        'page_title' => 'Login',
        'title' => 'Access your account',
        'subtitle' => 'Log in to Selenite and continue your journey of sharing and creativity.',
        'email' => 'Email',
        'password' => 'Password',
        'button' => 'Login',
        'register_text' => 'Don’t have an account?',
        'register_link' => 'Create one here',
    ],
    'register' => [
        'page_title'=> 'Register',
        'title' => 'Create your account',
        'subtitle' => 'Join the Selenite community and share your talent, knowledge, and creativity.',
        'username' => 'Username',
        'email' => 'Email',
        'password' => 'Password',
        'confirm_password' => 'Confirm password',
        'birth' => 'Date of birth',
        'birth_sub' => 'This information is private and will not be shown publicly or used to personalize content.',
        'day' => 'Day',
        'month' => 'Month',
        'year' => 'Year',
        'button' => 'Sign up',
        'signin_text' => 'Already have an account?',
        'signin_link' => 'Log in here',
    ],
    'navbar' => [
        'home' => 'Home',
        'username' => 'User',
        'conversation' => 'Messages',
        'notification' => 'Notifications',
        'definition' => 'Settings',
        'add_post' => 'New post',
        'signout' => 'Logout',
    ],
    'home' => [
        'page_title' => 'Home',
        'view_all' => 'All',
        'view_communities' => 'Communities',
        'view_search' => 'Explore',
    ],
    'profile' => [
        'page_title' => 'Profile',
        'follows' => 'Followers',
        'view_all' => 'Posts',
        'view_communities' => 'Communities',
        'view_likes' => 'Favorites',
    ],
    'notifications' => [
        'page_title' => 'Notifications',
    ],
    'conversations' => [
        'page_title' => 'Messages',
    ],
    'definitions' => [
        'page_title' => 'Settings',
        'profile' => 'Profile changes',
        'language' => [
            'name' => 'English',
            'title' => 'Language',
            'sub_title' => 'Select the application language.',
        ],
        'theme' => [
            'title' => 'Theme',
            'sub_title' => 'Choose between light or dark mode.',
            'light' => 'Light',
            'dark' => 'Dark',
        ],
        'name' => [
            'title' => 'Change name',
            'sub_title' => 'Update your profile name.',
            'input' => 'Type here...',
            'send' => 'Save'
        ],
        'avatar' => [
            'title' => 'Change avatar',
            'sub_title' => 'Update your avatar image.',
            'input' => 'Select image',
            'send' => 'Save'
        ],
        'background' => [
            'title' => 'Change background',
            'sub_title' => 'Update your profile background image.',
            'input' => 'Select image',
            'send' => 'Save'
        ]
    ],
    'create_community' => [
        'title' => 'Create community',
        'description' => 'Here you can create your communities',
        'name' => [
            'title' => 'Community name',
            'description'=> 'Enter the community name',
        ],
        'avatar' => [
            'title' => 'Profile image',
            'description'=> 'Upload the profile image',
        ],
        'background' => [
            'title' => 'Background image',
            'description'=> 'Upload the background image',
        ],
        'submit' => 'Create',
    ],
    'post' => [
        'avatar' => 'Profile image',
        'text'   => 'Post content',
        'image'  => 'Post image',
    ],
    'post_visualizer' => [
        'write' => 'Write a comment...',
        'send' => 'Send',
        'no_comments' => 'No comments yet',
    ],
    'warnings' => [
        'auth' => [
            'login' => 'Não foi possível iniciar sessão.',
            'logout' => 'Não foi possível terminar sessão.',
            'verify' => 'Não foi possível verificar a autenticação.',
            'register' => 'Não foi possível concluir o registo.',
        ],

        'post' => [
            'create' => 'Não foi possível criar a publicação.',
        ],

        'comment' => [
            'create' => 'Não foi possível criar o comentário.',
            'get' => 'Não foi possível obter os comentários.',
            'likes_handler' => 'Não foi possível processar os gostos da publicação.',
        ],

        'definitions' => [
            'name' => 'Não foi possível alterar o nome.',
            'avatar' => 'Não foi possível alterar o avatar.',
            'background' => 'Não foi possível alterar o fundo.',
            'main' => 'Não foi possível carregar as definições.',
        ],

        'home' => [
            'get_communities' => 'Não foi possível obter as comunidades.',
            'get_posts' => 'Não foi possível carregar a página inicial.',
        ],

        'notifications' => [
            'get' => 'Não foi possível carregar as notificações.',
        ],

        'profile' => [
            'user_info' => 'Não foi possível obter as informações do utilizador.',
            'user_posts' => 'Não foi possível obter as publicações do utilizador.',
            'community_info' => 'Não foi possível obter as informações da comunidade.',
            'community_posts' => 'Não foi possível obter as publicações da comunidade.',
            'create_community' => 'Não foi possível criar a comunidade.',
            'membership' => 'Não foi possível verificar a adesão à comunidade.',
            'members' => 'Não foi possível obter os membros da comunidade.',

            'follow' => [
                'to_follow' => 'Não foi possível seguir o perfil ou comunidade.',
                'following' => 'Não foi possível verificar se você segue o perfil ou comunidade.',
                'num_follow' => 'Não foi possível obter o número de seguidores.',
            ],
        ],
    ],
];