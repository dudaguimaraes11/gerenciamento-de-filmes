import * as model from '../models/movieModel.js';

//GetAll
export const getAll = async (req, res) => {
    try {
        const movie = await model.findAll(req.query);

        if (!movie || movie.length === 0) {
            return res.status(200).json({
                message: 'Nenhum filme encontrado.',
            });
        }
        res.json(movie);
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar filmes.' });
    }
};

//GetById

export const getById = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) {
            return res.status(400).json({ error: 'O ID enviado não é um número válido.' });
        }

        const data = await model.findById(id);
        if (!data) {
            return res.status(404).json({ error: 'Filme não encontrado.' });
        }
        res.json({ data });
    } catch (error) {
        console.error('Erro ao buscar:', error);
        res.status(500).json({ error: 'Erro ao buscar filme' });
    }
};

// POST
export const create = async (req, res) => {
    try {
        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do filme!',
            });
        }

        const { title, description, duration, genre, rating, available } = req.body;

        if (!title) return res.status(400).json({ error: 'O título é obrigatório!' });
        if (!duration) return res.status(400).json({ error: 'A duração é obrigatória!' });
        if (!genre) return res.status(400).json({ error: 'O gênero é obrigatório!' });
        if (!description) return res.status(400).json({ error: 'A descrição é obrigatória!' });
        if (rating === undefined) return res.status(400).json({ error: 'A avaliação é obrigatória!' });

// Validação: Título com mais de 3 caracteres

    if (title.length < 3)
            return res.status(400).json({ error: 'O título deve ter mais de três caracteres!' });

// Validação: Descrição deve ter mais de 10 caracteres

    if (description.length < 10)
            return res.status(400).json({ error: 'A descrição deve ter mais de dez caracteres!' });

// Validação: Duração deve ser um n° inteiro positivo

    if (!Number.isInteger(duration) || duration <= 0)
            return res
                .status(400)
                .json({ error: 'A duração deve ser um número inteiro positivo!' });

// Validação: Filmes com duração superior a 300 minutos não podem ser cadastrados

    if (duration > 300)
            return res.status(400).json({
                error: 'Filmes com duração superior a 300 minutos não podem ser cadastrados!',
            });

// Verificação: se gênero é válido

    const validGenres = [
            'Ação',
            'Drama',
            'Comédia',
            'Terror',
            'Romance',
            'Animação',
            'Ficção Científica',
            'Suspense',
        ];

        if (!validGenres.includes(genre)) {
            return res.status(400).json({ error: 'Gênero inválido.' });
        }

// Validação A nota (rating) deve estar entre 0 e 10
        if (rating < 0 || rating > 10)
            return res.status(400).json({
                error: 'A nota deve estar entre 0 e 10!',
            });

        const data = await model.create({
            title,
            description,
            duration,
            genre,
            rating: rating,
            available: true
        });

        res.status(201).json({
            message: 'Filme cadastrado com sucesso!',
            data,
        });
    } catch (error) {
        console.error('Erro ao criar:', error);
        res.status(500).json({ error: 'Erro interno no servidor ao salvar o filme.' });
    }
};


// PUT
export const update = async (req, res) => {
    try {
        const { id } = req.params;

        if (!req.body || Object.keys(req.body).length === 0) {
            return res.status(400).json({
                error: 'Corpo da requisição vazio. Envie os dados do exemplo!',
            });
        }

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });


        // Verifica se ID é um número válido 
        if (isNaN(id)) return res.status(400).json({error: 'ID inválido.'})

        // Verifica se o filme existe 
        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Filme não encontrado para atualizar.' });
        }

        // Verificação: Filmes com available = false não podem ser atualizados
        
        if (exists.available === false) {
            return res.status(400).json({
                error: 'Filmes indisponíveis não podem ser atualizados.',
            });
        }

        const { title, description, duration, genre, rating } = req.body; 

        // Validações de negócio 

        if (rating !== undefined && (rating < 0 || rating > 10)) {
            return res.status(400).json({error: 'A nota deve estar entre 0 e 10!'})
        }

        // Duração positiva e <300

        if (duration !==undefined) {
            if (!Number.isInteger(duration) || duration <= 0) {
                return res.status(400).json({ error: 'A duração deve ser um número posivo!'})
            }
            
            if (duration > 300) {
                return res.status(400).json({ error: 'Filmes com duração superior a 300 minutos não podem ser cadastrados.'})
            }
        }

        // Título com mínimo de 3 caracteres 

        if (title !== undefined && title.length < 3) {
            return res.status(400).json({ error: 'O título deve conter mais de 3 caracteres.'})
        }

        // Descrição mínima de 10 caracteres 

        if (description !== undefined && description.length < 10) {
            return res.status(400).json({ error: 'A descrição deve conter mais de 10 caracteres.'})
        }

        // Gênero válido 

        const validGenres = [
            'Ação',
            'Drama',
            'Comédia',
            'Terror',
            'Romance',
            'Animação',
            'Ficção Científica',
            'Suspense',
        ];

        if (genre !== undefined && !validGenres.includes(genre)) {
            return res.status(400).json({ error: 'Gênero inválido.' });
        }

        // Título duplicado 
        

        if (title !== undefined && title !== exists.title) {
            const existsTitle = await model.findByTitle(title); 
            if (existsTitle) {
                return res.status(400).json({ error: 'Já existe um filme com esse título!'})
            }
        }

        const data = await model.update(id, req.body); 

        res.json({
            message: `O filme '${data.title}' foi atualizado com sucesso!`, 
            data, 
        }); 

    } catch (error) {
        console.error('Erro ao atualizar', error); 
        res.status(500).json({ error: 'Erro ao atualizar filme.'})
    }
};

// DELETE
export const remove = async (req, res) => {
    try {
        const { id } = req.params;

        if (isNaN(id)) return res.status(400).json({ error: 'ID inválido.' });


        const exists = await model.findById(id);
        if (!exists) {
            return res.status(404).json({ error: 'Filme não encontrado para deletar.' });
        }

        // Verificação: Filmes com rating ≥ 9 não podem ser deletados

        if (exists.rating >= 9) {
            return res.status(400).json({
                error: 'Filmes com nota maior ou igual a 9 não podem ser deletados.'
            });
        }


        await model.remove(id);
        res.json({
            message: `O filme '${exists.title}' foi deletado com sucesso!`,
            deletado: exists,
        });
    } catch (error) {
        console.error('Erro ao deletar:', error);
        res.status(500).json({ error: 'Erro ao deletar filme' });
        }
    }; 