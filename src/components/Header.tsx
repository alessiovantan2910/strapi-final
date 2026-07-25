import { Link, NavLink } from 'react-router-dom'
import styled from 'styled-components'

// styled-components の例:CSS を JS の中に書く
const Bar = styled.header`
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 32px;
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid #e5e7eb;
`

const Logo = styled(Link)`
  font-size: 20px;
  font-weight: 800;
  color: #4f46e5;
  text-decoration: none;
`

const Nav = styled.nav`
  display: flex;
  gap: 24px;

  a {
    color: #374151;
    text-decoration: none;
    font-weight: 500;
    &:hover {
      color: #4f46e5;
    }
    &.active {
      color: #4f46e5;
    }
  }
`

export default function Header() {
  return (
    <Bar>
      <Logo to="/">MockSchool</Logo>
      <Nav>
        <NavLink to="/" end>ホーム</NavLink>
        <NavLink to="/blog">ブログ</NavLink>
      </Nav>
    </Bar>
  )
}