import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './Animacoes.css';

function Animacoes() {
  const [films, setFilms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    useEffect(() => {
    const fetchFilms = async () => {
        try {
        const response = await axios.get('https://ghibliapi.herokuapp.com/films');
        setFilms(response.data);
        } catch (err) {
        setError('Erro ao buscar os filmes. Tente novamente mais tarde.');
        }
        setLoading(false);
    };

    fetchFilms();
    }, []);
    };
