import { setUser, useAuth } from '@/features/auth';
import { Spinner } from '@heroui/react';
import { useEffect, type PropsWithChildren } from 'react';
import { useAppDispatch } from '../store';
import { supabase } from '@/shared/api/supabase';

export const AuthProvider = ({ children }: PropsWithChildren) => {
  const dispatch = useAppDispatch();
  const { isLoading } = useAuth();

  useEffect(() => {
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      dispatch(setUser(session?.user ?? null));
    });

    return () => subscription.unsubscribe();
  }, [dispatch]);

  if (isLoading) {
    return (
      <div className="flex h-screen w-screen flex-col items-center justify-center">
        <Spinner size="lg" />
        <span className="text-default-500 text-sm font-medium">Loading</span>
      </div>
    );
  }

  return <>{children}</>;
};
