/**
 * Mapeador de dados - Converte dados entre os formatos do sistema e do Supabase
 */
export class DataMapper {
  /**
   * Converte um post vindo do banco (formato snake_case) para o formato da interface (camelCase)
   */
  static mapPostToModel(dbPost: any) {
    return {
      id: dbPost.id,
      title: dbPost.title,
      slug: dbPost.slug,
      content: dbPost.content,
      excerpt: dbPost.excerpt,
      coverImage: dbPost.cover_image,
      category: dbPost.category,
      authorName: dbPost.author_name,
      authorAvatar: dbPost.author_avatar,
      createdAt: dbPost.created_at,
      updatedAt: dbPost.updated_at,
      readingTime: dbPost.reading_time || '5 min',
      tags: dbPost.tags || [],
      author_id: dbPost.author_id,
      views: dbPost.views || 0,
    };
  }

  /**
   * Converte um modelo do sistema para o formato do banco (snake_case)
   */
  static mapModelToPost(model: any) {
    return {
      title: model.title,
      slug: model.slug || model.title.toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, ''),
      content: model.content,
      excerpt: model.excerpt,
      cover_image: model.coverImage,
      category: model.category,
      author_name: model.authorName,
      author_avatar: model.authorAvatar,
      author_id: model.author_id,
      reading_time: model.readingTime,
      tags: model.tags,
      views: model.views || 0,
      // id e timestamps são gerados pelo banco
    };
  }
}
