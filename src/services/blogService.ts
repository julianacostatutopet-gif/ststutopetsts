import { supabase, handleSupabaseError } from '../lib/supabase';
import { DataMapper } from './dataMapper';

export const BlogService = {
  /**
   * CREATE - Cria um novo artigo
   */
  async createPost(postData: any) {
    try {
      const dbData = DataMapper.mapModelToPost(postData);
      const { data, error } = await supabase
        .from('posts')
        .insert([dbData])
        .select();

      if (error) throw error;
      return DataMapper.mapPostToModel(data[0]);
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * READ - Busca todos os artigos
   */
  async getPosts() {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      return data.map(DataMapper.mapPostToModel);
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * READ - Busca um artigo por ID
   */
  async getPostById(id: string) {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('id', id)
        .single();

      if (error) throw error;
      return DataMapper.mapPostToModel(data);
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * READ - Busca um artigo por Slug
   */
  async getPostBySlug(slug: string) {
    try {
      const { data, error } = await supabase
        .from('posts')
        .select('*')
        .eq('slug', slug)
        .single();

      if (error) throw error;
      return DataMapper.mapPostToModel(data);
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * UPDATE - Atualiza um artigo existente
   */
  async updatePost(id: string, updates: any) {
    try {
      const dbUpdates = DataMapper.mapModelToPost(updates);
      const { data, error } = await supabase
        .from('posts')
        .update(dbUpdates)
        .eq('id', id)
        .select();

      if (error) throw error;
      return DataMapper.mapPostToModel(data[0]);
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * DELETE - Remove um artigo
   */
  async deletePost(id: string) {
    try {
      const { error } = await supabase
        .from('posts')
        .delete()
        .eq('id', id);

      if (error) throw error;
      return true;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async incrementView(slug: string) {
    try {
      await supabase.rpc('increment_post_view', { post_slug: slug });
    } catch (error) {
      console.error('Erro ao incrementar views:', error);
    }
  },

  /**
   * REAL-TIME - Sincronização automática
   */
  subscribeToPosts(callback: (payload: any) => void) {
    return supabase
      .channel('posts_changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'posts' },
        (payload) => {
          console.log('Mudança detectada no banco:', payload);
          callback(payload);
        }
      )
      .subscribe();
  },

  /**
   * STORAGE - Upload e Gerenciamento de Mídia
   */
  async uploadImage(file: File) {
    try {
      const fileExt = file.name.split('.').pop();
      const fileName = `${Date.now()}-${Math.random().toString(36).substring(7)}.${fileExt}`;
      const filePath = `posts/${fileName}`;

      const { error: uploadError } = await supabase.storage
        .from('blog-images')
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      const { data } = supabase.storage
        .from('blog-images')
        .getPublicUrl(filePath);

      return data.publicUrl;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async listMedia() {
    try {
      const { data, error } = await supabase.storage
        .from('blog-images')
        .list('posts', {
          limit: 100,
          offset: 0,
          sortBy: { column: 'created_at', order: 'desc' },
        });

      if (error) throw error;

      // Adicionar a URL pública para cada arquivo
      return data.map(file => {
        const { data: { publicUrl } } = supabase.storage
          .from('blog-images')
          .getPublicUrl(`posts/${file.name}`);
        
        return {
          ...file,
          url: publicUrl,
          path: `posts/${file.name}`
        };
      });
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async deleteMedia(path: string) {
    try {
      const { data, error } = await supabase.storage
        .from('blog-images')
        .remove([path]);

      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * CATEGORIES - CRUD
   */
  async getCategories() {
    try {
      // 1. Busca as categorias cadastradas
      const { data: categories, error: catError } = await supabase
        .from('categories')
        .select('*')
        .order('name');
      
      if (catError) throw catError;

      // 2. Busca todas as categorias atribuídas nos posts para contar
      const { data: posts, error: postError } = await supabase
        .from('posts')
        .select('category');
      
      if (postError) throw postError;

      // 3. Sistema de contagem mais tolerante (ignora espaços extras e normaliza)
      const counts: Record<string, number> = {};
      posts?.forEach(p => {
        if (p.category) {
          const normalized = p.category.trim();
          counts[normalized] = (counts[normalized] || 0) + 1;
        }
      });

      // 4. Mapeia o resultado garantindo que "Cão" ou "Cachorros" sejam contabilizados 
      // se houver divergência histórica nos nomes
      return categories.map(cat => {
        const catName = cat.name.trim();
        let total = counts[catName] || 0;

        // Caso especial: Se a categoria for "Cão", mas existirem posts como "Cachorros"
        if (catName === 'Cão' && counts['Cachorros']) {
          total += counts['Cachorros'];
        }

        return {
          ...cat,
          post_count: total
        };
      });
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async createCategory(name: string, icon?: string) {
    try {
      const slug = name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');
      const { data, error } = await supabase
        .from('categories')
        .insert([{ name, slug, icon }])
        .select();
      if (error) throw error;
      return data[0];
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async deleteCategory(id: string) {
    try {
      const { error } = await supabase
        .from('categories')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return true;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * PAGES - CRUD para páginas dinâmicas
   */
  async getPages() {
    try {
      const { data, error } = await supabase
        .from('pages')
        .select('*')
        .order('title');
      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async createPage(pageData: any) {
    try {
      const slug = pageData.title.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-');
      const { data, error } = await supabase
        .from('pages')
        .insert([{ ...pageData, slug }])
        .select();
      if (error) throw error;
      return data[0];
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async updatePage(id: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('pages')
        .update(updates)
        .eq('id', id)
        .select();
      if (error) throw error;
      return data[0];
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async deletePage(id: string) {
    try {
      const { error } = await supabase
        .from('pages')
        .delete()
        .eq('id', id);
      if (error) throw error;
      return true;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * ADS - Gerenciamento de anúncios
   */
  async getAds() {
    try {
      const { data, error } = await supabase
        .from('ads')
        .select('*')
        .order('label');
      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async updateAd(locationId: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('ads')
        .update(updates)
        .eq('location_id', locationId)
        .select();
      if (error) throw error;
      return data[0];
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  /**
   * RESOLVER - Identifica o conteúdo pelo slug (Página, Post ou Categoria)
   */
  async resolveSlug(slug: string) {
    try {
      // 1. Tentar Artigo
      const { data: post } = await supabase.from('posts').select('*').eq('slug', slug).maybeSingle();
      if (post) return { type: 'article', data: DataMapper.mapPostToModel(post) };

      // 2. Tentar Página Dinâmica
      const { data: page } = await supabase.from('pages').select('*').eq('slug', slug).maybeSingle();
      if (page) return { type: 'page', data: page };

      // 3. Tentar Categoria
      const { data: cat } = await supabase.from('categories').select('*').eq('slug', slug).maybeSingle();
      if (cat) return { type: 'category', data: cat };

      return null;
    } catch (error) {
      console.error('Erro ao resolver slug:', error);
      return null;
    }
  },

  /**
   * USERS - Gerenciamento de Perfis
   */
  async getProfiles() {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async updateProfile(id: string, updates: any) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .update(updates)
        .eq('id', id)
        .select();
      if (error) throw error;
      return data[0];
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async deleteUser(userId: string) {
    return await supabase.rpc('delete_user', { user_id: userId });
  },

  /**
   * SETTINGS - Configurações Gerais
   */
  async getSettings() {
    try {
      const { data, error } = await supabase
        .from('settings')
        .select('*');
      if (error) throw error;
      return data;
    } catch (error) {
      handleSupabaseError(error);
    }
  },

  async updateSetting(key: string, value: string) {
    const { data, error } = await supabase
      .from('settings')
      .upsert({ key, value }, { onConflict: 'key' })
      .select();
    if (error) throw error;
    return data[0];
  }
};

/**
 * Autenticação do Usuário
 */
export const AuthService = {
  async signUp(email: string, pass: string) {
    const { data, error } = await supabase.auth.signUp({ email, password: pass });
    if (error) handleSupabaseError(error);
    return data;
  },

  async signIn(email: string, pass: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password: pass });
    if (error) handleSupabaseError(error);
    return data;
  },

  async signOut() {
    const { error } = await supabase.auth.signOut();
    if (error) handleSupabaseError(error);
  }
};
