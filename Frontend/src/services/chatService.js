import api from "./api";

export const createChat = async (repositoryId) => {
    const response = await api.post("/chats", {
        repositoryId
    });

    return response.data.chat;
};

export const getChats = async () => {
    const response = await api.get("/chats");
    return response.data.chats;
};

export const getChat = async (id) => {
    const response = await api.get(`/chats/${id}`);
    return response.data.chat;
};

export const sendMessage = async (id, question) => {
    const response = await api.post(
        `/chats/${id}/messages`,
        { question }
    );

    return response.data;
};

export const deleteChat = async (id) => {
    const response = await api.delete(`/chats/${id}`);
    return response.data;
};