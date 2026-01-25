/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { CreateTalkRequest } from '../models/CreateTalkRequest';
import type { FeedbackRequest } from '../models/FeedbackRequest';
import type { ScheduleTalkRequest } from '../models/ScheduleTalkRequest';
import type { TalkDetailDTO } from '../models/TalkDetailDTO';
import type { TalkDTO } from '../models/TalkDTO';
import type { VoteTalkRequest } from '../models/VoteTalkRequest';
import type { CancelablePromise } from '../core/CancelablePromise';
import { OpenAPI } from '../core/OpenAPI';
import { request as __request } from '../core/request';
export class TalksService {
    /**
     * Hole den Schedule (Talks) für eine Konferenz
     * @param conferenceId
     * @returns TalkDTO Der Schedule
     * @throws ApiError
     */
    public static getTalksForConference(
        conferenceId: string,
    ): CancelablePromise<Array<TalkDTO>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/conferences/{conferenceId}/talks',
            path: {
                'conferenceId': conferenceId,
            },
        });
    }
    /**
     * Einen neuen Talk einreichen
     * @param conferenceId
     * @param requestBody
     * @returns TalkDTO Talk erfolgreich angelegt
     * @throws ApiError
     */
    public static createTalk(
        conferenceId: string,
        requestBody: CreateTalkRequest,
    ): CancelablePromise<TalkDTO> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/conferences/{conferenceId}/talks',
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
     * Details eines Talks abrufen
     * @param talkId
     * @returns TalkDetailDTO Talk Details
     * @throws ApiError
     */
    public static getTalkDetails(
        talkId: string,
    ): CancelablePromise<TalkDetailDTO> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/talks/{talkId}',
            path: {
                'talkId': talkId,
            },
        });
    }
    /**
     * Update eines Talks (nur Organizer/Speaker)
     * @param talkId
     * @param requestBody
     * @returns TalkDTO Update erfolgreich
     * @throws ApiError
     */
    public static updateTalk(
        talkId: string,
        requestBody: CreateTalkRequest,
    ): CancelablePromise<TalkDTO> {
        return __request(OpenAPI, {
            method: 'PUT',
            url: '/talks/{talkId}',
            path: {
                'talkId': talkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
    /**
     * Einen Talk löschen
     * @param talkId
     * @returns void
     * @throws ApiError
     */
    public static deleteTalk(
        talkId: string,
    ): CancelablePromise<void> {
        return __request(OpenAPI, {
            method: 'DELETE',
            url: '/talks/{talkId}',
            path: {
                'talkId': talkId,
            },
            errors: {
                404: `Ressource nicht gefunden`,
            },
        });
    }
    /**
     * Einen Talk planen (Raum und Zeit zuweisen)
     * @param talkId
     * @param requestBody
     * @returns TalkDTO Talk erfolgreich geplant
     * @throws ApiError
     */
    public static scheduleTalk(
        talkId: string,
        requestBody: ScheduleTalkRequest,
    ): CancelablePromise<TalkDTO> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/talks/{talkId}/schedule',
            path: {
                'talkId': talkId,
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
     * Für einen Talk abstimmen (Up-/Downvote)
     * @param talkId
     * @param requestBody
     * @returns TalkDetailDTO Stimme erfolgreich gezählt
     * @throws ApiError
     */
    public static voteTalk(
        talkId: string,
        requestBody: VoteTalkRequest,
    ): CancelablePromise<TalkDetailDTO> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/talks/{talkId}/vote',
            path: {
                'talkId': talkId,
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
     * Slides (PDF) für einen Talk hochladen
     * @param talkId
     * @param formData
     * @returns TalkDetailDTO Upload erfolgreich
     * @throws ApiError
     */
    public static uploadSlides(
        talkId: string,
        formData?: {
            file?: Blob;
        },
    ): CancelablePromise<TalkDetailDTO> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/talks/{talkId}/slides',
            path: {
                'talkId': talkId,
            },
            formData: formData,
            mediaType: 'multipart/form-data',
            errors: {
                400: `Ungültige Eingabe`,
                404: `Ressource nicht gefunden`,
            },
        });
    }
    /**
     * Alle Feedbacks zu einem Talk abrufen
     * @param talkId
     * @returns Liste aller Feedbacks
     * @throws ApiError
     */
    public static getFeedbacks(
        talkId: string,
    ): CancelablePromise<Array<{
        id: string;
        talkId: string;
        rating: number;
        comment: string;
    }>> {
        return __request(OpenAPI, {
            method: 'GET',
            url: '/talks/{talkId}/feedback',
            path: {
                'talkId': talkId,
            },
        });
    }

    /**
     * Ausführliches Feedback zu einem Talk geben
     * @param talkId
     * @param requestBody
     * @returns any Feedback erfolgreich gespeichert
     * @throws ApiError
     */
    public static giveFeedback(
        talkId: string,
        requestBody: FeedbackRequest,
    ): CancelablePromise<any> {
        return __request(OpenAPI, {
            method: 'POST',
            url: '/talks/{talkId}/feedback',
            path: {
                'talkId': talkId,
            },
            body: requestBody,
            mediaType: 'application/json',
        });
    }
}
