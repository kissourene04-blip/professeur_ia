import { useEffect } from 'react';
import NetInfo from '@react-native-community/netinfo';
import { useDispatch } from 'react-redux';
import { setOffline } from '../store/slices/offlineSlice';

export function useOffline() {
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      dispatch(setOffline(!state.isConnected));
    });

    return unsubscribe;
  }, [dispatch]);
}
