import express from "express";

import { getWatchlist, addMovie, updateMovie, deleteMovie } from "../utils/db.js";

import { authenticate } from "../middleware/authenticate.js";
import { authorizeModification } from "../middleware/authorize.js";

const router = express.Router();

router.use(authenticate);
router.get("/:userId", (req, res) => {
    const userId = Number(req.params.userId);
    const watchlist = getWatchlist(userId);
    res
        .json({ watchlist: watchlist });
});

router.post("/:userId/movies", authorizeModification, (req, res) => {
    const userId = Number(req.params.userId);
    const { title, genre } = req.body;

    const movie = addMovie(userId, { title, genre });

    res
        .status(201)
        .json({ message: "Added movie", movie: movie });
});

router.put("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const userId = Number(req.params.userId);
    const movieId = Number(req.params.movieId);
    const { id, title, genre, watched } = req.body;

    const updates = {};
    if (id) { updates.id = id };
    if (title) { updates.title = title };
    if (genre) { updates.genre = genre };
    if (watched) { updates.watched = watched };

    const movie = updateMovie(userId, movieId, updates);

    res
        .status(200)
        .json({ message: "Updated movie", movie: movie });
});

router.delete("/:userId/movies/:movieId", authorizeModification, (req, res) => {
    const userId = Number(req.params.userId);
    const movieId = Number(req.params.movieId);

    deleteMovie(userId, movieId);
    res
        .json({ message: "Deleted movie" });
});

export default router;