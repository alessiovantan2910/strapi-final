import { useParams , Link } from "react-router-dom";
import { useState , useEffect } from "react";
import {fetchArticleBySlug,  strapiMedia ,type Article } from '../lib/strapi';



function BlogDetail() {
    const {slug} = useParams<{ slug: string }>();
    const [article, setArticle] = useState <Article | null>(null);
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // slug が存在しない場合は何もしない
            fetchArticleBySlug(slug).
            // 取得した記事を state にセットし、ローディング状態を解除する
then(setArticle)
// 例外処理を追加して、エラーが発生した場合にエラーメッセージを表示するようにしました。
.catch((error) => {
    console.error('Error fetching article:', error);
})
.finally(() => setLoading(false));
}, [slug])
// 例外処理を追加して、エラーが発生した場合にエラーメッセージを表示するようにしました。
try{
    if (loading) {
    return <div>Loading...</div>;       
}
}catch (error) {
    return <div>Error: {error.message}</div>;
}       


  return (
  <main className="max-w-3xl mx-auto px-6 py-16">
      <Link to="/blog" className="text-indigo-600 hover:underline">
        ← ブログ一覧へ戻る
      </Link>
      <h1 className="text-4xl font-bold mt-6 mb-4">{article.title}</h1>
      <p className="text-gray-400 mb-8">
        {new Date(article.publishedAt).toLocaleDateString('ja-JP')}
      </p>
      {article.cover && (
        <img
          src={strapiMedia(article.cover.url) ?? undefined}
          alt={article.title}
          className="w-full rounded-2xl mb-10"
        />
      )}

      <div className="prose max-w-none whitespace-pre-wrap leading-relaxed text-gray-800">
        {article.content}
      </div>
    </main>
  )
}

export default BlogDetail