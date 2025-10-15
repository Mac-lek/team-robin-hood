import { useLocation, useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import { SignupFooter } from '../SignUp/SignupFooter';
import InputField from '../SignUp/InputField';
import { storeCustomerAuth } from '../utils/auth';

const Signup = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { car, filters, formData } = state;

  const handleRegistered = (profile) => {
    const fullName = [profile.firstName, profile.lastName].filter(Boolean).join(' ');
    const enrichedProfile = {
      ...profile,
      phoneNumber: formData?.phoneNumber || '',
      driverLicenseNumber: formData?.drivingLicenseNumber || '',
      dateOfBirth: formData?.dateOfBirth || '',
    };
    storeCustomerAuth(enrichedProfile);

    const mergedFormData = {
      ...formData,
      email: profile.email,
      fullName,
    };
    if (car) {
      navigate('/checkout', {
        replace: true,
        state: {
          car,
          filters,
          mode: 'account',
          formData: mergedFormData,
        },
      });
    } else {
      navigate('/cars', { replace: true });
    }
  };

  return (
    <>
      <Header />
      <InputField
        initialEmail={formData?.email || ''}
        initialFullName={formData?.fullName || ''}
        onRegistered={handleRegistered}
      />
      <SignupFooter />
    </>
  );
};

export default Signup;
