import { initializeApp } from 'firebase/app';
import { getDatabase } from 'firebase/database';

const firebaseConfig = {
	apiKey: 'AIzaSyCV1KPmjFP7BfCuHXSt31-i4J8kKGzjCfw',
	authDomain: 'react-server-firebase-test.firebaseapp.com',
	databaseURL:
		'https://react-server-firebase-test-default-rtdb.europe-west1.firebasedatabase.app',
	projectId: 'react-server-firebase-test',
	storageBucket: 'react-server-firebase-test.firebasestorage.app',
	messagingSenderId: '115963124274',
	appId: '1:115963124274:web:f8f7b27a6085ce36d8fa2b',
};

const app = initializeApp(firebaseConfig);

export const db = getDatabase(app);
