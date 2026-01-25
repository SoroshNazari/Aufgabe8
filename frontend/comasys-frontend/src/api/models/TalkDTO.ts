/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { TalkStatus } from './TalkStatus';
/**
 * Leichte Version für Listenansichten
 */
export type TalkDTO = {
    id: string;
    title: string;
    speakerName?: string;
    startTime?: string;
    endTime?: string;
    roomName?: string;
    status: TalkStatus;
    conferenceId?: string;
};

