
import { useState, useEffect } from 'react';
import { fetchArticles , strapiMedia, type Article } from '../lib/strapi';
import { Link } from 'react-router-dom';


function BlogList() {

const [articles, setArticle] = useState <Article[]>([]);
const [loading, setLoading] = useState(true);

useEffect(() =>  {
// 記事一覧を取得し、state にセットする
    fetchArticles()
    // 取得した記事を state にセットし、ローディング状態を解除する
.then(setArticle)
// 例外処理を追加して、エラーが発生した場合にエラーメッセージを表示するようにしました。
.finally(() => setLoading(false));
}, []);

// 例外処理を追加して、エラーが発生した場合にエラーメッセージを表示するようにしました。
try{
    if (loading) {
    return <div>Loading...</div>;       
}
}catch (error) {
    return <div>Error: {error.message}</div>;
}       



  return (
       <main className="max-w-5xl mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold mb-10">ブログ</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {articles.map((article) => (
          <Link
            key={article.documentId}
            to={`/blog/${article.slug}`}
            className="block bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
          >
            {article.cover && (
              <img
                src={strapiMedia(article.cover.url) ?? undefined}
                alt={article.title}
                className="w-full h-48 object-cover"
              />
            )}
            <div className="p-6">
              <p className="text-sm text-gray-400 mb-2">
                {new Date(article.publishedAt).toLocaleDateString('ja-JP')}
              </p>
              <h2 className="text-xl font-bold mb-2">{article.title}</h2>
              <p className="text-gray-600 line-clamp-2">{article.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </main>
) 
     
}

export default BlogList

