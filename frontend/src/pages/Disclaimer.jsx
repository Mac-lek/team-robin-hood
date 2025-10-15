import { useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Content from '../Disclamer/Content';
import DisclamerHeader from '../Disclamer/DisclamerHeader';
import HeroSection from '../Disclamer/HeroSection';
import { SignupFooter } from '../SignUp/SignupFooter';

const Disclaimer = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { car, filters, formData } = location.state || {};

  useEffect(() => {
    if (!car) {
      navigate('/cars', { replace: true });
    }
  }, [car, navigate]);

  const handleContinue = () => {
    if (!car) {
      navigate('/cars', { replace: true });
      return;
    }
    navigate('/checkout', {
      state: {
        car,
        filters,
        mode: 'guest',
        formData,
      },
    });
  };

  const handleCancel = () => {
    if (!car) {
      navigate('/cars', { replace: true });
      return;
    }
    navigate('/rent', {
      state: {
        car,
        filters,
        formData,
      },
    });
  };

  return (
    <div>
      <DisclamerHeader />
      <HeroSection />
      <Content car={car} filters={filters} formData={formData} onContinue={handleContinue} onCancel={handleCancel} />
      <SignupFooter />
    </div>
  );
};

export default Disclaimer;
