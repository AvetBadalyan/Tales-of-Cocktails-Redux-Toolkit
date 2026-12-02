import CocktailList from '@components/CocktailList/CocktailList'
import Filters from '@components/Filters/Filters'
import RecentlyViewed from '@components/RecentlyViewed/RecentlyViewed'
import SearchInput from '@components/Search/SearchInput'
import {
	fetchCocktails,
	selectCocktails,
	selectError
} from '@redux/features/cocktailSlice'
import { fetchRandomCocktail } from '@services/cocktailApi'
import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import './Cocktails.scss'

export default function Cocktails() {
	const dispatch = useDispatch()
	const navigate = useNavigate()
	const cocktails = useSelector(selectCocktails)
	const listError = useSelector(selectError)
	const [surpriseError, setSurpriseError] = useState(false)

	useEffect(() => {
		if (cocktails.length === 0) {
			dispatch(fetchCocktails())
		}
	}, [cocktails.length, dispatch])

	const handleSurprise = async () => {
		setSurpriseError(false)
		try {
			const data = await fetchRandomCocktail()
			navigate(`/cocktail/${data.drinks[0].idDrink}`)
		} catch (err) {
			console.error('Failed to get random cocktail:', err)
			setSurpriseError(true)
		}
	}

	return (
		<div className="cocktails-page">
			{/* Screen-reader-only h1 — this page has no visible heading */}
			<h1 className="sr-only">Browse Cocktails</h1>

			<div className="cocktails-page__top-bar">
				<SearchInput />
				<button
					className="cocktails-page__surprise-btn"
					onClick={handleSurprise}
				>
					🎲 Surprise Me
				</button>
			</div>

			{/* Show API error if the list fetch fails */}
			{listError && (
				<p className="cocktails-page__error" role="alert">
					{listError}
				</p>
			)}

			{/* Show inline error if the random cocktail fetch fails */}
			{surpriseError && (
				<p className="cocktails-page__error" role="alert">
					Could not load a random cocktail. Please try again.
				</p>
			)}

			<Filters />
			<RecentlyViewed />
			<CocktailList />
		</div>
	)
}
