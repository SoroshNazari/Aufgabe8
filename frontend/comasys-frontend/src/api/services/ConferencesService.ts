/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { ConferenceDTO } from '../models/ConferenceDTO';
import type { CreateConferenceRequest } from '../models/CreateConferenceRequest';
import type { NotificationRequest } from '../models/NotificationRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class ConferencesService {
    /**
     * Liste alle Konferenzen
     * @returns ConferenceDTO Erfolgreiche Abfrage
     * @throws ApiError
     */
    public static getConferences(): CancelablePromise<Array<ConferenceDTO>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/conferences',
        });
    }
    /**
     * Eine neue Konferenz anlegen
     * @param requestBody
     * @returns ConferenceDTO Konferenz erfolgreich angelegt
     * @throws ApiError
     */
    public static createConference(
        requestBody: CreateConferenceRequest,
    ): CancelablePromise<ConferenceDTO> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/conferences',
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Ungültige Eingabe`,
            },
        });
    }
    /**
     * Eine Konferenz löschen
     * @param conferenceId
     * @returns void
     * @throws ApiError
     */
    public static deleteConference(
        conferenceId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/conferences/{conferenceId}',
            path: {
                'conferenceId': conferenceId,
            },
            errors: {
                404: `Ressource nicht gefunden`,
            },
        });
    }
    /**
     * Eine Konferenz aktualisieren
     * @param conferenceId
     * @param requestBody
     * @returns ConferenceDTO Konferenz erfolgreich aktualisiert
     * @throws ApiError
     */
    public static updateConference(
        conferenceId: string,
        requestBody: CreateConferenceRequest,
    ): CancelablePromise<ConferenceDTO> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/conferences/{conferenceId}',
            path: {
                'conferenceId': conferenceId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                400: `Ungültige Eingabe`,
                404: `Ressource nicht gefunden`,
            },
        });
    }
    /**
     * Eine Nachricht an alle Teilnehmer senden
     * @param conferenceId
     * @param requestBody
     * @returns any Nachricht wurde in die Warteschlange gestellt
     * @throws ApiError
     */
    public static sendNotification(
        conferenceId: string,
        requestBody: NotificationRequest,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/conferences/{conferenceId}/notifications',
            path: {
                'conferenceId': conferenceId,
            },
            body: requestBody,
            mediaType: 'application/json',
            errors: {
                403: `Nur für Organisatoren erlaubt`,
            },
        });
    }
}
