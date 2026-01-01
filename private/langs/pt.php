<?php
return [
    'base' => [
        'username' => 'Utilizador',
        'avatar' => '/public/global/img/avatar.svg',
        'avatar_alt' => 'Imagem de perfil',
        'background' => '/public/global/img/background.svg',
        'background_alt' => 'Imagem de fundo',
        'search' => '/public/global/img/search.gif',
        'search_alt' => 'Animação de pesquisa',
        'anywhere' => 'Atingiste o fim',
    ],
    'login' => [
        'page_title' => 'Entrar',
        'title' => 'Aceda à sua conta',
        'subtitle' => 'Entre na Selenite e continue a sua jornada de partilha e criatividade.',
        'email' => 'E-mail',
        'password' => 'Senha',
        'button' => 'Entrar',
        'register_text' => 'Ainda não tem conta?',
        'register_link' => 'Crie a sua conta',
    ],
    'register' => [
        'page_title'=> 'Criar conta',
        'title' => 'Registe-se na Selenite',
        'subtitle' => 'Junte-se à comunidade e partilhe o seu talento, conhecimento e criatividade.',
        'username' => 'Nome de utilizador',
        'email' => 'E-mail',
        'password' => 'Senha',
        'confirm_password' => 'Confirmar senha',
        'birth' => 'Data de nascimento',
        'birth_sub' => 'Esta informação é privada e não será mostrada publicamente nem usada para personalizar o conteúdo.',
        'day' => 'Dia',
        'month' => 'Mês',
        'year' => 'Ano',
        'button' => 'Registar',
        'signin_text' => 'Já tem conta?',
        'signin_link' => 'Inicie sessão',
    ],
    'navbar' => [
        'home' => 'Início',
        'username' => 'Utilizador',
        'conversation' => 'Mensagens',
        'notification' => 'Notificações',
        'definition' => 'Definições',
        'add_post' => 'Nova publicação',
    ],
    'home' => [
        'page_title' => 'Início',
        'view_all' => 'Tudo',
        'view_communities' => 'Comunidades',
        'view_search' => 'Explorar',
    ],
    'profile' => [
        'page_title' => 'Perfil',
        'follows' => 'Seguidores',
        'view_all' => 'Publicações',
        'view_communities' => 'Comunidades',
        'view_likes' => 'Favoritos',
    ],
    'notifications' => [
        'page_title' => 'Notificações',
        'community' => [
            'title' => "Nova notificação na comunidade ",
            'subtitle' => "Pode clicar na notificação para ir á comunidade."
        ],
        'user' => [
            'title' => "Nova notificação pelo utilizador ",
            'subtitle' => "Pode clicar na notificação para ir ao perfil."
        ]
    ],
    'conversations' => [
        'page_title' => 'Mensagens',
    ],
    'definitions' => [
        'page_title' => 'Definições',
        'language' => [
            'name' => 'Português',
            'title' => 'Idioma',
            'sub_title' => 'Selecione o idioma da aplicação.',
        ],
        'theme' => [
            'title' => 'Tema',
            'sub_title' => 'Escolha entre o modo claro ou escuro.',
            'light' => 'Claro',
            'dark' => 'Escuro',
        ],
        'profile' => [
            'title' => 'Alterações no perfil',
            'sub_title' => 'Clique para fazer alterações no perfil',
            'name' => [
                'title' => 'Alterar nome',
                'sub_title' => 'Atualize o nome do seu perfil.',
                'input' => 'Escreva aqui...',
                'send' => 'Guardar'
            ],
            'avatar' => [
                'title' => 'Alterar avatar',
                'sub_title' => 'Atualize a imagem do seu avatar.',
                'input' => 'Selecionar imagem',
                'send' => 'Guardar'
            ],
            'background' => [
                'title' => 'Alterar fundo',
                'sub_title' => 'Atualize a imagem de fundo do seu perfil.',
                'input' => 'Selecionar imagem',
                'send' => 'Guardar'
            ],
        ],
        'signout' => "Sair de conta"
    ],
    'create_post' => [
        'exclusive_options' => [
            '0' => 'Publicação não exclusiva',
            '1' => 'Publicação exclusiva',
        ],
        'textarea' => 'Escreva algo...',
        'file_input' => 'Carregar imagem',
        'submit' => 'Publicar',
    ],
    'create_community' => [
        'title' => 'Criar comunidade',
        'description' => 'Aqui pode criar as suas comunidades',
        'name' => [
            'title' => 'Nome da comunidade',
            'description'=> 'Insira o nome da comunidade',
        ],
        'avatar' => [
            'title' => 'Imagem de perfil',
            'description'=> 'Carregue a imagem de perfil',
        ],
        'background' => [
            'title' => 'Imagem de fundo',
            'description'=> 'Carregue a imagem de fundo',
        ],
        'submit' => 'Criar',
    ],
    'post' => [
        'avatar' => 'Imagem de perfil',
        'text'   => 'Conteúdo da publicação',
        'image'  => 'Imagem da publicação',
    ],
    'post_visualizer' => [
        'write' => 'Escreva um comentário...',
        'send' => 'Enviar',
        'no_comments' => 'Ainda sem comentários',
    ],
    'warnings' => [
        'auth' => [
            'login' => 'Não foi possível iniciar sessão.',
            'logout' => 'Não foi possível terminar sessão.',
            'verify' => 'Não foi possível verificar a autenticação.',
            'register' => 'Não foi possível enviar os dados de registo.',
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
                'num_follow' => 'Não foi possível obter o número de seguidores.', ],
        ],
    ],
];