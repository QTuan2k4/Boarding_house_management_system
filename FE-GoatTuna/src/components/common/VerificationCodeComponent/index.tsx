import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { Button } from '@mui/material';

import { authAPI } from '@/services/authAPI';
import { AuthVerificationProps } from '@/types/auth';

// Constants
const VERIFICATION_CODE_LENGTH = 6;
const VERIFICATION_EXPIRE_SECONDS = 300;

const AuthVerification = ({ type, email, onVerified, onBack }: AuthVerificationProps) => {
  const [code, setCode] = useState<string[]>(Array(VERIFICATION_CODE_LENGTH).fill(''));
  const [error, setError] = useState<string | null>(null);
  const [timeLeft, setTimeLeft] = useState(VERIFICATION_EXPIRE_SECONDS);
  const [isResendDisabled, setIsResendDisabled] = useState(true);

  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const navigate = useNavigate();

  useEffect(() => {
    if (!email) {
      navigate('/forgot-password');
    }
  }, [email, navigate]);

  useEffect(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setIsResendDisabled(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  const handleCodeChange = (e: React.ChangeEvent<HTMLInputElement>, index: number) => {
    const value = e.target.value;
    if (/^\d*$/.test(value) && value.length <= 1) {
      const newCode = [...code];
      newCode[index] = value;
      setCode(newCode);
      setError(null);
      if (value && index < VERIFICATION_CODE_LENGTH - 1) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace' && !code[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async () => {
    const fullCode = code.join('').trim();
    setError(null);

    if (timeLeft <= 0) {
      setError(
        'The verification code has expired. Please click "Resend" to receive new digit code.'
      );
      return;
    }

    if (fullCode.length !== VERIFICATION_CODE_LENGTH) {
      setError(`Please enter a full ${VERIFICATION_CODE_LENGTH} digits.`);
      return;
    }

    try {
      if (type === 'register') {
        await authAPI.verifyRegistration({ email, otp: fullCode });
      } else {
        await authAPI.verifyCode({ email, otp: fullCode });
      }
      onVerified();
    } catch (err: any) {
      const message = err?.response?.data?.message || 'Incorrect verification code.';
      setError(message);
    }
  };

  const handleResendCode = () => {
    setTimeLeft(VERIFICATION_EXPIRE_SECONDS);
    setIsResendDisabled(true);
    setCode(Array(VERIFICATION_CODE_LENGTH).fill(''));
    setError(null);
    inputRefs.current[0]?.focus();
    alert('A new verification code has been sent to your email.');
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  if (!email) return null;

  return (
    <div className="flex relative flex-col mb-0 max-w-full w-[448px]">
      <div className="flex overflow-hidden flex-col justify-center px-8 pt-8 pb-10 mt-8 bg-white rounded-2xl shadow-lg">
        <div className="flex items-center gap-3 mb-4">
          <button
            onClick={onBack}
            className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-100 transition"
          >
            <ArrowBackIcon className="text-gray-700 text-base" />
          </button>
          <h1 className="text-2xl font-semibold text-blue-dark">Verification code</h1>
        </div>

        <p className="text-sm text-gray-600 mb-6 w-full text-left">
          Code sent to your email{' '}
          <span className="text-base text-black">
            <strong>{email}</strong>
          </span>
          . Please enter it below.
        </p>

        <div className="w-full mb-2 text-left">
          <span className="text-sm text-gray-700">
            <span className="text-gray-600">Code expires in</span>{' '}
            <span className="font-bold text-black">{formatTime(timeLeft)}</span>
          </span>
        </div>

        <div className="flex gap-2 justify-center mb-6 w-full">
          {code.map((digit, index) => (
            <input
              key={index}
              ref={(el) => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              value={digit}
              onChange={(e) => handleCodeChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              className={`
                w-14 h-14 text-center text-2xl font-bold rounded-lg border-2
                text-black
                ${error ? 'border-red-500' : 'border-gray-300 focus:border-blue-500'}
                focus:outline-none focus:ring-1 focus:ring-blue-500
                transition-colors duration-200
              `}
              style={{ WebkitAppearance: 'none', MozAppearance: 'textfield' }}
            />
          ))}
        </div>

        {error && <p className="text-red-500 text-sm mb-4 text-left">{error}</p>}

        <Button
          variant="contained"
          onClick={handleSubmit}
          size="large"
          type="submit"
          disabled={code.join('').trim().length !== VERIFICATION_CODE_LENGTH}
          sx={{ textTransform: 'none' }}
        >
          Confirm
        </Button>

        <p className="text-sm text-gray-600 mt-2 text-center">
          Haven't received code yet?{' '}
          <button
            onClick={handleResendCode}
            className={`font-normal ${
              isResendDisabled
                ? 'text-gray-400 cursor-not-allowed'
                : 'text-blue-600 hover:underline'
            }`}
            disabled={isResendDisabled}
          >
            Resend
          </button>
        </p>
      </div>
    </div>
  );
};

export default AuthVerification;
