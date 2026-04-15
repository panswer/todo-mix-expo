import { useQuery } from "@tanstack/react-query";

export const API_HOST = "https://nekos.best";

export const actions: Record<string, string> = {
    neko: "api/v2/neko",
};

export interface NekoItem {
    artist_name: string;
    artist_href: string;
    source_url: string;
    url: string;
}

export interface NekoResult {
    results: NekoItem[];
}

export const fetchNeko = (): Promise<NekoResult> => fetch(`${API_HOST}/${actions.neko}?amount=10`)
    .then(res => res.json());

export const useNeko = () => useQuery({
    queryKey: ["neko"],
    queryFn: fetchNeko,
});
