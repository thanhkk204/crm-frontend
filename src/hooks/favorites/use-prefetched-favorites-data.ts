import type { Favorite } from '@/types/favorites';
import { useMemo } from 'react';
import { useAuth } from '@/contexts/auth-provider';
import { useFavorite } from '@/contexts/favorite-provider';

type PrefetchedFavoritesData = {
  favorites: Favorite[];
  workspaceFavorites: Favorite[];
  currentWorkspaceMemberId: string | undefined;
};

export const usePrefetchedFavoritesData = (): PrefetchedFavoritesData => {
  const { workspaceMember } = useAuth();
  const { prefetchFavorites } = useFavorite();
  const currentWorkspaceMemberId = workspaceMember?.id;
  const favorites = useMemo(() => {
    return prefetchFavorites.filter(
      favorite => favorite.forWorkspaceMemberId === currentWorkspaceMemberId,
    );
  }, [prefetchFavorites, currentWorkspaceMemberId]);

  const workspaceFavorites = useMemo(() => {
    return prefetchFavorites.filter(
      favorite => !favorite.forWorkspaceMemberId,
    );
  }, [prefetchFavorites]);

  return {
    favorites,
    workspaceFavorites,
    currentWorkspaceMemberId,
  };
};
