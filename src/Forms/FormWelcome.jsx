import { useAuth } from '../context/AuthContext';

export default function FormWelcome() {
  const { fullName } = useAuth();

  return fullName
    ? <p className="text-center mb-2">Welcome, {fullName}</p>
    : null;
}
