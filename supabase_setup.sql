-- Tabela de Posts do Blog
CREATE TABLE IF NOT EXISTS public.posts (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    excerpt TEXT,
    cover_image TEXT,
    category TEXT,
    author_name TEXT,
    author_avatar TEXT,
    reading_time TEXT,
    tags TEXT[] DEFAULT '{}',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL
);

-- Habilitar Realtime para a tabela posts
ALTER PUBLICATION supabase_realtime ADD TABLE posts;

-- Políticas de RLS (Segurança)
ALTER TABLE public.posts ENABLE ROW LEVEL SECURITY;

-- Política de Leitura Pública
CREATE POLICY "Leitura pública de posts" ON public.posts
    FOR SELECT USING (true);

-- Política de Escrita apenas para Autenticados (Exemplo)
CREATE POLICY "Apenas admin pode modificar posts" ON public.posts
    FOR ALL USING (auth.role() = 'authenticated');
