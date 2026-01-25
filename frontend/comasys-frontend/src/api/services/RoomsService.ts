/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateRoomRequest } from '../models/CreateRoomRequest';
import type { RoomDTO } from '../models/RoomDTO';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class RoomsService {
    /**
     * Liste alle Räume
     * @returns RoomDTO Liste der Räume
     * @throws ApiError
     */
    public static getRooms(): CancelablePromise<Array<RoomDTO>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/rooms',
        });
    }
    /**
     * Neuen Raum anlegen
     * @param requestBody
     * @returns RoomDTO Raum angelegt
     * @throws ApiError
     */
    public static createRoom(
        requestBody: CreateRoomRequest,
    ): CancelablePromise<RoomDTO> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/rooms',
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Raum aktualisieren
     * @param roomId
     * @param requestBody
     * @returns any Raum aktualisiert
     * @throws ApiError
     */
    public static updateRoom(
        roomId: string,
        requestBody: CreateRoomRequest,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/rooms/{roomId}',
            path: {
                'roomId': roomId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Raum löschen
     * @param roomId
     * @returns void
     * @throws ApiError
     */
    public static deleteRoom(
        roomId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/rooms/{roomId}',
            path: {
                'roomId': roomId,
            },
        });
    }
}
