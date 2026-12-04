document.addEventListener('DOMContentLoaded', () => {
	const input = document.getElementById('searchInput');
	const clearBtn = document.getElementById('clearBtn');
	const container = document.getElementById('resultsContainer');
	let emojis = [];

	const render = (list) => {
		container.innerHTML = list.length
			? list
					.map(
						(item) =>
							`<div class="emoji-card">
								<div class="emoji-card__icon">${item.emoji}</div>
								<div class="emoji-card__title">${item.title}</div>
								<div class="emoji-card__tags">${item.keywords}</div>
							</div>`
					)
					.join('')
			: '<div class="no-results no-results_visible">Ничего не найдено.</div>';
	};

	fetch('emojis.json')
		.then((response) => response.json())
		.then((data) => {
			emojis = data;
			render(emojis.slice(0, 20));
		})
		.catch(() => render([]));

	input.addEventListener('input', () => {
		const query = input.value.trim().toLowerCase();
		clearBtn.classList.toggle('clear-btn_visible', query.length > 0);

		if (!query) {
			return render(emojis.slice(0, 20));
		}

		const filteredEmojis = emojis.filter(
			(emoji) =>
				emoji.title.toLowerCase().startsWith(query) ||
				emoji.keywords
					.toLowerCase()
					.split(' ')
					.some((keyword) => keyword.startsWith(query))
		);

		render(filteredEmojis.slice(0, 50));
	});

	clearBtn.addEventListener('click', () => {
		input.value = '';
		input.dispatchEvent(new Event('input'));
		input.focus();
	});
});
