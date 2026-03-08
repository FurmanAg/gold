import { BsCart3 } from 'react-icons/bs';
import { MdOutlineDevices, MdOutlineLock } from 'react-icons/md';
import './Services.css';

const SERVICES = [
  { id: 1, icon: <BsCart3 />, title: 'E-Commerce', text: 'Proin iaculis purus consequat sem cure digni ssim. Donec porttitor entum suscipit aenean rhoncus posuere odio in tincidunt.' },
  { id: 2, icon: <MdOutlineDevices />, title: 'Responsive Web', text: 'Proin iaculis purus consequat sem cure digni ssim. Donec porttitor entum suscipit aenean rhoncus posuere odio in tincidunt.' },
  { id: 3, icon: <MdOutlineLock />, title: 'Web Security', text: 'Proin iaculis purus consequat sem cure digni ssim. Donec porttitor entum suscipit aenean rhoncus posuere odio in tincidunt.' },
];

const Services = () => {
  return (
    <section className="services">
      <h2 className="services-title">SERVICES</h2>
      <div className="services-grid">
        {SERVICES.map(({ id, icon, title, text }) => (
          <div key={id} className="service-item">
            <div className="service-icon">{icon}</div>
            <h3 className="service-name">{title}</h3>
            <p className="service-text">{text}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
