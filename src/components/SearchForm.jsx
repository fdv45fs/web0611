import React from 'react';

export default function SearchForm({ onChangeValue }) {
	return (
		<input
			type="text"
			placeholder="Tìm theo name, username"
			onChange={(e) => onChangeValue(e.target.value)}
		/>
	);
}

