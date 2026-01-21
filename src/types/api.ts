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