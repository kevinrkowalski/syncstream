export interface Artists {
    Items: Artist[],
    TotalRecordCount: number
}

export interface Artist {
    BackdropImageTags: [],
    Id: string,
    ImageTags: {},
    IsFolder: boolean,
    Name: string,
    RunTimeTicks: number,
    ServerId: string,
    Type: string
}

export interface AlbumArtistItem {
    Name: string;
    Id: string;
}

export interface Album {
    AlbumArtist: string;
    AlbumArtists: AlbumArtistItem[];
    ArtistItems: AlbumArtistItem[];
    Artists: string[];
    BackdropImageTags: string[];
    Composers: string[];
    Id: string;
    ImageTags: {};
    IsFolder: boolean;
    Name: string;
    ParentBackdropImageTags: string[];
    ParentBackdropItemId: string;
    ParentLogoImageTag: string;
    ParentLogoItemId: string;
    PrimaryImageAspectRatio: number;
    PrimaryImageItemId: string;
    PrimaryImageTag: string;
    RunTimeTicks: number;
    ServerId: string;
    Type: string;
}

export interface Albums {
    Items: Album[],
    TotalRecordCount: number
}

export interface AudioTrack {
    Name: string;
    ServerId: string;
    Id: string;
    RunTimeTicks: number;
    IndexNumber: number;
    ParentIndexNumber: number;
    IsFolder: boolean;
    Type: string;
    ParentBackdropItemId: string;
    ParentBackdropImageTags: string[];
    Artists: string[];
    ArtistItems: AlbumArtistItem[];
    Composers: string[];
    Album: string;
    AlbumId: string;
    AlbumArtist: string;
    AlbumArtists: AlbumArtistItem[];
    ImageTags: Record<string, string>;
    BackdropImageTags: string[];
    MediaType: string;
}

export interface AlbumTracks {
    Items: AudioTrack[];
    TotalRecordCount: number;
}