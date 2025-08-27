
import Navbar from './Navbar';
import './AppLayout.css'; 

const AppLayout = () => {
  return (
    <div className="app-layout">
      <div className="logo">
        <img src="/logo.jpg"  className="logo-img" />
      </div>
       <Navbar />
    </div>
  );
};

export default AppLayout;
