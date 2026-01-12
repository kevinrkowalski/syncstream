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