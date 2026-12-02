import { useDebounce } from '@hooks'
import {
	fetchCocktails,
	fetchSearchCocktail,
	setActiveFilter
} from '@redux/features/cocktailSlice'
import { useEffect, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import './SearchInput.scss'

export default function SearchInput() {
	const [searchText, setSearchText] = useState('')
	const debouncedSearch = useDebounce(searchText, 500)
	const dispatch = useDispatch()

	// Skip the effect on the very first render so we don't double-fetch on mount.
	// Cocktails.jsx already dispatches fetchCocktails() on initial load.
	const isFirstRender = useRef(true)

	useEffect(() => {
		if (isFirstRender.current) {
			isFirstRender.current = false
			return
		}

		if (debouncedSearch.trim()) {
			dispatch(setActiveFilter(null))
			dispatch(fetchSearchCocktail({ searchText: debouncedSearch.trim() }))
		} else {
			// User cleared the search — restore the full list
			dispatch(fetchCocktails())
		}
	}, [debouncedSearch, dispatch])

	const handleClear = () => {
		setSearchText('')
	}

	return (
		<div className="search">
			<form className="search__form" onSubmit={e => e.preventDefault()}>
				<span className="search__icon" aria-hidden="true">
					🔍
				</span>
				<input
					type="text"
					className="search__input"
					value={searchText}
					onChange={e => setSearchText(e.target.value)}
					placeholder="Search cocktails..."
					aria-label="Search cocktails"
				/>
				{searchText && (
					<button
						type="button"
						className="search__clear"
						onClick={handleClear}
						aria-label="Clear search"
					>
						✕
					</button>
				)}
			</form>
		</div>
	)
}
