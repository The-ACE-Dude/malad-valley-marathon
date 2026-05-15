import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface UpdateSlideArgs {
    id: SlideId;
    title?: string;
    active?: boolean;
    order?: bigint;
    mediaUrl?: string;
    mediaType?: MediaType;
}
export type Timestamp = bigint;
export interface SlideView {
    id: SlideId;
    title?: string;
    active: boolean;
    order: bigint;
    createdAt: Timestamp;
    mediaUrl: string;
    mediaType: MediaType;
}
export type SlideId = bigint;
export interface AddSlideArgs {
    title?: string;
    order: bigint;
    mediaUrl: string;
    mediaType: MediaType;
}
export enum MediaType {
    video = "video",
    image = "image"
}
export interface backendInterface {
    adminAddSlide(args: AddSlideArgs): Promise<SlideView>;
    adminGetAllSlides(): Promise<Array<SlideView>>;
    adminRemoveSlide(id: SlideId): Promise<boolean>;
    adminReorderSlides(orderedIds: Array<SlideId>): Promise<boolean>;
    adminUpdateSlide(args: UpdateSlideArgs): Promise<SlideView | null>;
    getActiveSlides(): Promise<Array<SlideView>>;
}
