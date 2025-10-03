import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useAuthStore = create(
  persist(
    (set, get) => ({
      user: null,
      
      initializeUser: () => {
        const existingUser = get().user;
        if (!existingUser) {
          const newUser = {
            id: crypto.randomUUID(),
            email: 'demo@student.com',
            createdAt: new Date().toISOString(),
            subscriptionTier: 'free',
            dailySolvesRemaining: 3,
            totalSolvesCount: 0
          };
          set({ user: newUser });
        } else {
          // Reset daily solves if it's a new day
          const lastReset = new Date(existingUser.lastDailyReset || existingUser.createdAt);
          const today = new Date();
          const isNewDay = lastReset.toDateString() !== today.toDateString();
          
          if (isNewDay && existingUser.subscriptionTier === 'free') {
            set({
              user: {
                ...existingUser,
                dailySolvesRemaining: 3,
                lastDailyReset: today.toISOString()
              }
            });
          }
        }
      },
      
      decrementSolves: () => {
        const user = get().user;
        if (user && user.subscriptionTier === 'free' && user.dailySolvesRemaining > 0) {
          set({
            user: {
              ...user,
              dailySolvesRemaining: user.dailySolvesRemaining - 1,
              totalSolvesCount: user.totalSolvesCount + 1
            }
          });
        } else if (user && user.subscriptionTier === 'unlimited') {
          set({
            user: {
              ...user,
              totalSolvesCount: user.totalSolvesCount + 1
            }
          });
        }
      },
      
      addSolves: (count) => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              dailySolvesRemaining: user.dailySolvesRemaining + count
            }
          });
        }
      },
      
      upgradeSubscription: (tier) => {
        const user = get().user;
        if (user) {
          set({
            user: {
              ...user,
              subscriptionTier: tier,
              dailySolvesRemaining: tier === 'unlimited' ? Infinity : user.dailySolvesRemaining
            }
          });
        }
      }
    }),
    {
      name: 'snapsolve-auth',
      partialize: (state) => ({ user: state.user })
    }
  )
);