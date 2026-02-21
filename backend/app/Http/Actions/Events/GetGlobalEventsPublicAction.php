<?php

namespace HiEvents\Http\Actions\Events;

use HiEvents\Http\Actions\BaseAction;
use HiEvents\Resources\Event\EventResourcePublic;
use HiEvents\Services\Application\Handlers\Event\DTO\GetGlobalPublicEventsDTO;
use HiEvents\Services\Application\Handlers\Event\GetGlobalPublicEventsHandler;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class GetGlobalEventsPublicAction extends BaseAction
{
    public function __construct(
        private readonly GetGlobalPublicEventsHandler $handler,
    ) {
    }

    public function __invoke(Request $request): JsonResponse
    {
        $events = $this->handler->handle(new GetGlobalPublicEventsDTO(
            queryParams: $this->getPaginationQueryParams($request),
        ));

        return $this->resourceResponse(
            resource: EventResourcePublic::class,
            data: $events,
        );
    }
}
