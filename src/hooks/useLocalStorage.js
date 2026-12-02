import { useState, useCallback, useRef } from 'react'

/**
 * Custom hook for managing localStorage with React state.
 * @param {string} key - The localStorage key
 * @param {*} initialValue - Default value if key doesn't exist
 * @returns {[*, Function, Function]} - [value, setValue, removeValue]
 */
export const useLocalStorage = (key, initialValue) => {
	const [storedValue, setStoredValue] = useState(() => {
		try {
			const item = window.localStorage.getItem(key)
			return item ? JSON.parse(item) : initialValue
		} catch (error) {
			console.warn(`Error reading localStorage key "${key}":`, error)
			return initialValue
		}
	})

	// Keep a ref to the latest stored value so setValue doesn't need
	// storedValue in its dependency array (which would change on every update
	// and cause any effect that uses setValue as a dep to re-run infinitely).
	const storedValueRef = useRef(storedValue)
	storedValueRef.current = storedValue

	const setValue = useCallback(
		value => {
			try {
				// Support the same function-updater pattern as useState
				const valueToStore =
					value instanceof Function ? value(storedValueRef.current) : value
				setStoredValue(valueToStore)
				window.localStorage.setItem(key, JSON.stringify(valueToStore))
			} catch (error) {
				console.warn(`Error setting localStorage key "${key}":`, error)
			}
		},
		[key] // stable — does not change when storedValue changes
	)

	const removeValue = useCallback(() => {
		try {
			window.localStorage.removeItem(key)
			setStoredValue(initialValue)
		} catch (error) {
			console.warn(`Error removing localStorage key "${key}":`, error)
		}
	}, [key, initialValue])

	return [storedValue, setValue, removeValue]
}

export default useLocalStorage
