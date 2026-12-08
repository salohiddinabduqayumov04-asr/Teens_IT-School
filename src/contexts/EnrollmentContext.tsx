import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import type { CourseId } from '../data/site'

interface EnrollmentState {
  isOpen: boolean
  preselectedCourse: CourseId | null
}

interface EnrollmentContextValue extends EnrollmentState {
  openEnrollment: (courseId?: CourseId) => void
  closeEnrollment: () => void
}

const EnrollmentContext = createContext<EnrollmentContextValue | null>(null)

export function EnrollmentProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<EnrollmentState>({
    isOpen: false,
    preselectedCourse: null,
  })

  const openEnrollment = useCallback((courseId?: CourseId) => {
    setState({ isOpen: true, preselectedCourse: courseId ?? null })
  }, [])

  const closeEnrollment = useCallback(() => {
    setState((current) => ({ ...current, isOpen: false }))
  }, [])

  const value = useMemo<EnrollmentContextValue>(
    () => ({ ...state, openEnrollment, closeEnrollment }),
    [state, openEnrollment, closeEnrollment],
  )

  return (
    <EnrollmentContext.Provider value={value}>
      {children}
    </EnrollmentContext.Provider>
  )
}

export function useEnrollment() {
  const context = useContext(EnrollmentContext)
  if (!context) {
    throw new Error('useEnrollment must be used inside EnrollmentProvider')
  }
  return context
}
