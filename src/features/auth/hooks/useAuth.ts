import { useSelector } from 'react-redux';
import { selectIsAuthLoading, selectUser } from '../model/selectors';
import { supabase } from '@/shared/api/supabase';

export const useAuth = () => {
  const user = useSelector(selectUser);
  const isLoading = useSelector(selectIsAuthLoading);

  const signOut = async () => {
    await supabase.auth.signOut();
  };

  return { user, isLoading, signOut };
};
