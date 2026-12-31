import {
    createContext,
    createElement,
    useState,
    useCallback
} from "react";

import * as service from "../services/repositoryService";

export const RepositoryContext = createContext(null);

export function RepositoryProvider({ children }) {
    const [repositories, setRepositories] = useState([]);

    const refresh = useCallback(async () => {
        const data = await service.getRepositories();

        setRepositories(data);

        return data;
    }, []);

    const upload = async (file) => {
        const repository = await service.uploadRepository(file);

        setRepositories((previous) => [
            repository,
            ...previous
        ]);

        return repository;
    };

    const remove = async (id) => {
        await service.deleteRepository(id);

        setRepositories((previous) =>
            previous.filter((repo) => repo._id !== id)
        );
    };

    return createElement(
        RepositoryContext.Provider,
        {
            value: {
                repositories,
                refresh,
                upload,
                remove
            }
        },
        children
    );
}