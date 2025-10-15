import { useLocation, useNavigate } from 'react-router-dom';
import { SignupFooter } from '../SignUp/SignupFooter';
import SigninInput from '../SignIn/SigninInput';
import { storeCustomerAuth } from '../utils/auth';

const SignIn = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const state = location.state || {};
  const { car, filters, formData, from } = state;

  const handleAuthenticated = ({ email }) => {
    const fullName = formData?.fullName || '';
    const [firstName = email.split('@')[0], ...rest] = fullName.trim().split(' ').filter(Boolean);
    const profile = {
      id: Date.now(),
      email,
      firstName,
      lastName: rest.join(' '),
      phoneNumber: formData?.phoneNumber || '',
      driverLicenseNumber: formData?.drivingLicenseNumber || '',
      dateOfBirth: formData?.dateOfBirth || '',
    };
    storeCustomerAuth(profile);

    const mergedFormData = {
      ...formData,
      email,
      fullName: fullName || [firstName, ...rest].filter(Boolean).join(' '),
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
    } else if (from) {
      navigate(from, { replace: true });
    } else {
      navigate('/cars', { replace: true });
    }
  };

  return (
    <div>
      <SigninInput
        initialEmail={formData?.email || ''}
        formData={formData || {}}
        car={car}
        filters={filters}
        onAuthenticated={handleAuthenticated}
      />
      <SignupFooter />
    </div>
  );
};

export default SignIn;
