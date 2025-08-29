import './Header.css';

interface IHeaderProps {
    title: string; 
}

function Header(props: IHeaderProps) {
  return (
    <header className='header-root'>
      <h1>{props.title}</h1>
    </header>
  );
}

export default Header;