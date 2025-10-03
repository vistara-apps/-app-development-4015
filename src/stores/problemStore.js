import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export const useProblemStore = create(
  persist(
    (set, get) => ({
      problems: [],
      currentProblem: null,
      
      addProblem: (problemData) => {
        const problem = {
          id: crypto.randomUUID(),
          ...problemData,
          createdAt: new Date().toISOString(),
          status: 'pending',
          masteryCheckPassed: false
        };
        
        set((state) => ({
          problems: [problem, ...state.problems],
          currentProblem: problem
        }));
        
        return problem.id;
      },
      
      updateProblem: (id, updates) => {
        set((state) => {
          const updatedProblems = state.problems.map(problem =>
            problem.id === id ? { ...problem, ...updates } : problem
          );
          
          const updatedCurrent = state.currentProblem?.id === id
            ? { ...state.currentProblem, ...updates }
            : state.currentProblem;
          
          return {
            problems: updatedProblems,
            currentProblem: updatedCurrent
          };
        });
      },
      
      setCurrentProblem: (problem) => {
        set({ currentProblem: problem });
      },
      
      deleteProblem: (id) => {
        set((state) => ({
          problems: state.problems.filter(problem => problem.id !== id),
          currentProblem: state.currentProblem?.id === id ? null : state.currentProblem
        }));
      }
    }),
    {
      name: 'snapsolve-problems',
      partialize: (state) => ({ problems: state.problems })
    }
  )
);