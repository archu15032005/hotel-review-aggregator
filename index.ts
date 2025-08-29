export interface Review {
    id: string;
    rating: number;
    comment: string;
    date: Date;
    source: string;
}

export interface Metrics {
    overallRating: number;
    reviewCount: number;
    trends: Record<string, number>;
}