import { Link } from 'react-router-dom'
import styled from 'styled-components'

// ===== Hero セクション(styled-components 使用) =====
const Hero = styled.section`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  padding: 96px 24px;
  background: linear-gradient(135deg, #eef2ff 0%, #faf5ff 100%);
`

const Title = styled.h1`
  font-size: clamp(32px, 5vw, 56px);
  font-weight: 800;
  line-height: 1.2;
  margin: 0 0 16px;

  span {
    color: #4f46e5;
  }
`

const CTA = styled(Link)`
  display: inline-block;
  margin-top: 32px;
  padding: 14px 40px;
  background: #4f46e5;
  color: #fff;
  border-radius: 9999px;
  font-weight: 700;
  text-decoration: none;
  transition: background 0.2s;

  &:hover {
    background: #4338ca;
  }
`

// ===== Features セクション(Tailwind 使用) =====
const features = [
  { title: '現役エンジニアが指導', desc: '実務で使われる技術をそのまま学べるカリキュラム。' },
  { title: '実践型カリキュラム', desc: 'LP制作・ブログ実装・アプリ開発まで手を動かして学ぶ。' },
  { title: 'ポートフォリオ完成', desc: '卒業時には就職活動で使える作品が手元に残る。' },
]

export default function Home() {
  return (
    <main>
      <Hero>
        <Title>
          未経験から<span>Webエンジニア</span>へ
        </Title>
        <p className="text-lg text-gray-600 max-w-xl">
          React と最新のヘッドレスCMSを使った実践型プログラミングスクール(モックアップ)
        </p>
        <CTA to="/blog">ブログを見る</CTA>
      </Hero>

      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-12">選ばれる理由</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((f) => (
            <div key={f.title} className="bg-white border border-gray-200 rounded-2xl p-8 shadow-sm hover:shadow-md transition">
              <h3 className="text-xl font-bold mb-3 text-indigo-600">{f.title}</h3>
              <p className="text-gray-600 leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  )
}
