import { useEffect, useState } from 'react';
import { ref, onValue, remove, set } from 'firebase/database';
import { db } from './firebase';
import styles from './App.module.css';

function App() {
	const [todos, setTodos] = useState([]);
	const [newTodo, setNewTodo] = useState('');
	const [currentUpdating, setCurrentUpdating] = useState('');
	const [isSorted, setIsSorted] = useState(false);
	const [findedTodos, setFindedTodos] = useState([]);
	const [searchValue, setSearchValue] = useState('');

	useEffect(() => {
		const todosDbRef = ref(db, 'todos');

		return onValue(todosDbRef, (snapshot) => {
			let loadedTodos = [];
			if (snapshot.val()) loadedTodos = Object.entries(snapshot.val());

			if (isSorted)
				setTodos(
					loadedTodos.sort((a, b) =>
						a[1].title.toLowerCase().localeCompare(b[1].title.toLowerCase()),
					),
				);
			else setTodos(loadedTodos);
		});
	}, [isSorted]);

	const addTodoButtonHandle = () => {
		if (!newTodo) {
			setNewTodo('');
			return;
		}
		const newId = Date.now();
		const todosDbRef = ref(db, `todos/${newId}/`);

		set(todosDbRef, {
			id: newId,
			title: newTodo.trim(),
		})
			.then(() => {
				setNewTodo('');
			})
			.finally(() => resetSearch());
	};

	const deleteTodoButtonHandler = (targetId) => {
		const todosDbRef = ref(db, `todos/${targetId}`);
		remove(todosDbRef).finally(() => resetSearch());
	};

	const updateButtonHandler = (e, targetId) => {
		if (e.code === 'Enter') {
			if (!e.target.value) {
				setCurrentUpdating('');
				return;
			}

			const todosDbRef = ref(db, `todos/${targetId}`);
			set(todosDbRef, {
				id: targetId,
				title: e.target.value.trim(),
			}).finally(() => {
				setCurrentUpdating('');
				resetSearch();
			});
		}
	};

	const searchInputHandler = (value) => {
		setSearchValue(value);
		if (value && value.length > 2) {
			setFindedTodos(todos.filter((todo) => todo[1].title.includes(value)));
		} else setFindedTodos([]);
	};

	const sortTodosButtonHandler = () => {
		setIsSorted((prev) => !prev);
		resetSearch();
	};
	const resetSearch = () => {
		setFindedTodos([]);
		setSearchValue('');
	};

	return (
		<div className={styles.appContainer}>
			{todos.length > 0 && (
				<div className={styles.searchContainer}>
					<h3>Поиск в списке дел:</h3>
					<input
						className={styles.searchInput}
						type="text"
						placeholder="Поиск начинается с трех символов"
						value={searchValue}
						onChange={({ target }) => searchInputHandler(target.value)}
					/>
				</div>
			)}

			{(findedTodos.length === 0 ? todos : findedTodos).map(
				([key, { id, title }]) => {
					return (
						<div className={styles.todoItem} key={key}>
							<p id={id}>{title}</p>
							<div className={styles.todoItemOptionsContainer}>
								<button
									id={id}
									onClick={() => deleteTodoButtonHandler(id)}
								>
									Удалить дело
								</button>
								{currentUpdating === id ? (
									<input
										onKeyUp={(event) =>
											updateButtonHandler(event, id)
										}
										placeholder="Нажми Enter, чтобы обновить"
									></input>
								) : (
									<button onClick={() => setCurrentUpdating(id)}>
										Обновить дело
									</button>
								)}
							</div>
						</div>
					);
				},
			)}
			<input
				type="text"
				value={newTodo}
				className={styles.addTodoInput}
				onChange={({ target }) => {
					setNewTodo(target.value);
				}}
			/>
			<button onClick={addTodoButtonHandle}>Добавить дело</button>
			<button onClick={sortTodosButtonHandler}>
				{isSorted ? 'Отменить сортировку' : 'По алфавиту'}
			</button>
		</div>
	);
}

export default App;
