import { FaShoppingBag } from 'react-icons/fa'
import { HeaderContainer, HeaderContent, HeaderTitle } from './styles/HeaderStyle'

const Header = () => {
  return (
    <HeaderContainer>
      <HeaderContent>
        <FaShoppingBag style={{ fontSize: 40 }} />
        <HeaderTitle>Bennys Bling</HeaderTitle>
      </HeaderContent>
    </HeaderContainer>
  )
}

export default Header

