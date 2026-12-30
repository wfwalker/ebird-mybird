$(document).ready(function () {
	$('input').attr('autocomplete', 'off')

	$('.typeahead').typeahead({
		source: function (thing, process) {
			$.ajax({
				url: '/searchdata?searchtext=' + encodeURIComponent(thing)
			}).done(function (data) {
				process(data)
			})
		},
		updater: function (item) {
			this.$element[0].value = item
			this.$element[0].form.submit()
			return item
		},
		minLength: 3,
		items: 'all'
	})
})

document.addEventListener('DOMContentLoaded', function () {
	// "Show all photos" toggle buttons
	document.querySelectorAll('[data-bw-show-all]').forEach(function (btn) {
		btn.addEventListener('click', function () {
			var section = btn.closest('.bw-gallery-section')
			if (!section) return
			section.querySelectorAll('.bw-photo-hidden').forEach(function (el) {
				el.classList.remove('bw-photo-hidden')
			})
			btn.remove()
		})
	})

	// Native <dialog> photo lightbox
	var dialog = document.getElementById('photo-lightbox')
	if (!dialog) return

	var imgEl = document.getElementById('bw-lightbox-img')
	var titleEl = document.getElementById('bw-lightbox-title')
	var subtitleEl = document.getElementById('bw-lightbox-subtitle')
	var metaEl = document.getElementById('bw-lightbox-meta')
	var taxonLink = document.getElementById('bw-lightbox-taxon')
	var tripLink = document.getElementById('bw-lightbox-trip')
	var smugmugLink = document.getElementById('bw-lightbox-smugmug')
	var prevBtn = document.getElementById('bw-lightbox-prev')
	var nextBtn = document.getElementById('bw-lightbox-next')

	var activeCards = []
	var activeIndex = -1

	function renderSlide(index) {
		if (!activeCards.length) return
		activeIndex = (index + activeCards.length) % activeCards.length
		var card = activeCards[activeIndex]
		var photoUrl = card.getAttribute('data-photo-url') || ''
		var commonName = card.getAttribute('data-common-name') || ''
		var sciName = card.getAttribute('data-sci-name') || ''
		var dateStr = card.getAttribute('data-date') || ''
		var locStr = card.getAttribute('data-location') || ''
		var webUri = card.getAttribute('data-web-uri') || ''
		var taxonUrl = card.getAttribute('data-taxon-url') || ''
		var tripUrl = card.getAttribute('data-trip-url') || ''

		imgEl.src = photoUrl
		imgEl.alt = commonName
		titleEl.textContent = commonName
		subtitleEl.textContent = sciName

		var metaParts = []
		if (locStr) metaParts.push(locStr)
		if (dateStr) metaParts.push(dateStr)
		metaParts.push((activeIndex + 1) + ' / ' + activeCards.length)
		metaEl.textContent = metaParts.join(' • ')

		taxonLink.href = taxonUrl
		taxonLink.style.display = taxonUrl ? '' : 'none'

		tripLink.href = tripUrl
		tripLink.style.display = tripUrl ? '' : 'none'

		smugmugLink.href = webUri
		smugmugLink.style.display = webUri ? '' : 'none'

		var showNav = activeCards.length > 1
		prevBtn.style.display = showNav ? '' : 'none'
		nextBtn.style.display = showNav ? '' : 'none'
	}

	document.addEventListener('click', function (e) {
		var card = e.target.closest('[data-bw-photo-card]')
		if (!card) return
		var gallery = card.closest('[data-bw-gallery]')
		activeCards = gallery
			? Array.prototype.slice.call(gallery.querySelectorAll('[data-bw-photo-card]'))
			: [card]
		var idx = activeCards.indexOf(card)
		renderSlide(idx >= 0 ? idx : 0)
		dialog.showModal()
	})

	prevBtn.addEventListener('click', function () {
		renderSlide(activeIndex - 1)
	})

	nextBtn.addEventListener('click', function () {
		renderSlide(activeIndex + 1)
	})

	dialog.addEventListener('keydown', function (e) {
		if (!dialog.open) return
		if (e.key === 'ArrowLeft') {
			e.preventDefault()
			renderSlide(activeIndex - 1)
		} else if (e.key === 'ArrowRight') {
			e.preventDefault()
			renderSlide(activeIndex + 1)
		}
	})

	dialog.addEventListener('close', function () {
		dialog.returnValue = ''
	})

	// Light-dismiss fallback for browsers without <dialog closedby="any"> support (e.g. Safari)
	if (!('closedBy' in HTMLDialogElement.prototype)) {
		var isOutside = function (e) {
			var r = dialog.getBoundingClientRect()
			return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
		}
		var pressedOutside = false
		dialog.addEventListener('pointerdown', function (e) {
			pressedOutside = isOutside(e)
		})
		dialog.addEventListener('pointerup', function (e) {
			if (pressedOutside && isOutside(e)) {
				dialog.close()
			}
		})
	}
})
