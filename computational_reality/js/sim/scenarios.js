/*
 * SCENARIOS.JS - The Registry
 * Maps HTML data-scenario attributes to specific Model/Renderer pairs.
 */

import { TransistorModel } from './models/transistor.js?v=2';
import { TransistorRenderer } from './renderers/transistor_renderer.js?v=2';
import { LogicGateModel } from './models/gates.js?v=2';
import { LogicRenderer } from './renderers/gate_renderer.js?v=2';
import { RippleAdderModel } from './models/adder.js?v=2';
import { RippleRenderer } from './renderers/adder_renderer.js?v=2';
import { ClockModel } from './models/clock.js?v=2';
import { ClockRenderer } from './renderers/clock_renderer.js?v=2';
import { BitModel } from './models/bits.js?v=2';
import { BitRenderer } from './renderers/bits_renderer.js?v=2';
import { StackModel } from './models/stack.js?v=2';
import { StackRenderer } from './renderers/stack_renderer.js?v=2';
import { PointerModel } from './models/pointer.js?v=2';
import { PointerRenderer } from './renderers/pointer_renderer.js?v=2';
import { ArrayModel } from './models/array.js?v=2';
import { ArrayRenderer } from './renderers/array_renderer.js?v=2';
import { StructModel } from './models/struct.js?v=2';
import { StructRenderer } from './renderers/struct_renderer.js?v=2';
import { HierarchyModel } from './models/hierarchy.js?v=2';
import { HierarchyRenderer } from './renderers/hierarchy_renderer.js?v=2';
import { CacheGridModel } from './models/cache_grid.js?v=2';
import { CacheGridRenderer } from './renderers/cache_grid_renderer.js?v=2';
import { PrefetchModel } from './models/prefetch.js?v=2';
import { PrefetchRenderer } from './renderers/prefetch_renderer.js?v=2';
import { TlbModel } from './models/tlb.js?v=2';
import { TlbRenderer } from './renderers/tlb_renderer.js?v=2';
import { MesiModel } from './models/mesi.js?v=2';
import { MesiRenderer } from './renderers/mesi_renderer.js?v=2';
import { QueueModel } from './models/queue.js?v=2';
import { QueueRenderer } from './renderers/queue_renderer.js?v=2';
import { ListModel } from './models/list.js?v=2';
import { ListRenderer } from './renderers/list_renderer.js?v=2';
import { HashModel } from './models/hash.js?v=2';
import { HashRenderer } from './renderers/hash_renderer.js?v=2';
import { TreeModel } from './models/tree.js?v=3';
import { TreeRenderer } from './renderers/tree_renderer.js?v=3';
import { PipelineModel } from './models/pipeline.js?v=3';
import { PipelineRenderer } from './renderers/pipeline_renderer.js?v=3';
import { RobModel } from './models/rob.js?v=3';
import { RobRenderer } from './renderers/rob_renderer.js?v=3';
import { PredictionModel } from './models/prediction.js?v=3';
import { PredictionRenderer } from './renderers/prediction_renderer.js?v=3';
import { MispredictionModel } from './models/misprediction.js?v=3';
import { MispredictionRenderer } from './renderers/misprediction_renderer.js?v=3';
import { BtbModel } from './models/btb.js?v=3';
import { BtbRenderer } from './renderers/btb_renderer.js?v=3';
import { SearchModel } from './models/search.js?v=3';
import { SearchRenderer } from './renderers/search_renderer.js?v=3';
import { BinarySearchModel } from './models/binary_search.js?v=3';
import { BinarySearchRenderer } from './renderers/binary_search_renderer.js?v=3';
import { TraversalModel } from './models/traversal.js?v=3';
import { TraversalRenderer } from './renderers/traversal_renderer.js?v=4';
import { PathfindingModel } from './models/pathfinding.js?v=3';
import { PathfindingRenderer } from './renderers/pathfinding_renderer.js?v=3';
import { ChaosModel } from './models/chaos.js?v=3';
import { ChaosRenderer } from './renderers/chaos_renderer.js?v=3';
import { EntropyModel } from './models/entropy.js?v=1';
import { EntropyRenderer } from './renderers/entropy_renderer.js?v=1';
import { SchedulerModel } from './models/scheduler.js?v=1';
import { SchedulerRenderer } from './renderers/scheduler_renderer.js?v=1';
import { PageFaultModel } from './models/page_fault.js?v=1';
import { PageFaultRenderer } from './renderers/page_fault_renderer.js?v=1';
import { ThrashingModel } from './models/thrashing.js?v=1';
import { ThrashingRenderer } from './renderers/thrashing_renderer.js?v=1';
import { ICacheModel } from './models/icache.js?v=1';
import { ICacheRenderer } from './renderers/icache_renderer.js?v=1';
import { DecodeModel } from './models/decode.js?v=1';
import { DecodeRenderer } from './renderers/decode_renderer.js?v=1';
import { HistoryModel } from './models/history.js?v=1';
import { HistoryRenderer } from './renderers/history_renderer.js?v=1';
import { PathologicalModel } from './models/pathological.js?v=1';
import { PathologicalRenderer } from './renderers/pathological_renderer.js?v=1';
import { SideChannelModel } from './models/side_channel.js?v=1';
import { SideChannelRenderer } from './renderers/side_channel_renderer.js?v=1';
import { IntensityModel } from './models/intensity.js?v=1';
import { IntensityRenderer } from './renderers/intensity_renderer.js?v=1';
import { TilingModel } from './models/tiling.js?v=1';
import { TilingRenderer } from './renderers/tiling_renderer.js?v=1';

export const SCENARIOS = {
    'transistor-switch': {
        model: TransistorModel,
        renderer: TransistorRenderer,
        invariants: []
    },
    'logic-gates': {
        model: LogicGateModel,
        renderer: LogicRenderer,
        invariants: []
    },
    'ripple-adder': {
        model: RippleAdderModel,
        renderer: RippleRenderer,
        invariants: []
    },
    'clock-latch': {
        model: ClockModel,
        renderer: ClockRenderer,
        invariants: []
    },
    'bit-interpreter': {
        model: BitModel,
        renderer: BitRenderer,
        invariants: []
    },
    'stack-frame': {
        model: StackModel,
        renderer: StackRenderer,
        invariants: []
    },
    'pointer-chase': {
        model: PointerModel,
        renderer: PointerRenderer,
        invariants: []
    },
    'burst-mode': {
        model: ArrayModel,
        renderer: ArrayRenderer,
        invariants: []
    },
    'memory-hierarchy': {
        model: HierarchyModel,
        renderer: HierarchyRenderer,
        invariants: []
    },
    'cache-grid': {
        model: CacheGridModel,
        renderer: CacheGridRenderer,
        invariants: []
    },
    'prefetch-watcher': {
        model: PrefetchModel,
        renderer: PrefetchRenderer,
        invariants: []
    },
    'memory-tlb': {
        model: TlbModel,
        renderer: TlbRenderer,
        invariants: []
    },
    'cache-coherence': {
        model: MesiModel,
        renderer: MesiRenderer,
        invariants: []
    },
    'struct-packer': {
        model: StructModel,
        renderer: StructRenderer,
        invariants: []
    },
    'queue-ring': {
        model: QueueModel,
        renderer: QueueRenderer,
        invariants: []
    },
    'list-fragmentation': {
        model: ListModel,
        renderer: ListRenderer,
        invariants: []
    },
    'hash-entropy': {
        model: HashModel,
        renderer: HashRenderer,
        invariants: []
    },
    'tree-hierarchy': {
        model: TreeModel,
        renderer: TreeRenderer,
        invariants: []
    },
    'pipeline-factory': {
        model: PipelineModel,
        renderer: PipelineRenderer,
        invariants: []
    },
    'rob-illusion': {
        model: RobModel,
        renderer: RobRenderer,
        invariants: []
    },
    'branch-oracle': {
        model: PredictionModel,
        renderer: PredictionRenderer,
        invariants: []
    },
    'misprediction-chaos': {
        model: MispredictionModel,
        renderer: MispredictionRenderer,
        invariants: []
    },
    'indirect-prediction': {
        model: BtbModel,
        renderer: BtbRenderer,
        invariants: []
    },
    'linear-search': {
        model: SearchModel,
        renderer: SearchRenderer,
        invariants: []
    },
    'binary-search': {
        model: BinarySearchModel,
        renderer: BinarySearchRenderer,
        invariants: []
    },
    'tree-traversal': {
        model: TraversalModel,
        renderer: TraversalRenderer,
        invariants: []
    },
    'graph-bfs': {
        model: PathfindingModel,
        renderer: PathfindingRenderer,
        invariants: []
    },
    'working-set': {
        model: ChaosModel,
        renderer: ChaosRenderer,
        invariants: []
    },
    'entropy-os': {
        model: EntropyModel,
        renderer: EntropyRenderer,
        invariants: []
    },
    'scheduler-rr': {
        model: SchedulerModel,
        renderer: SchedulerRenderer,
        invariants: []
    },
    'page-fault': {
        model: PageFaultModel,
        renderer: PageFaultRenderer,
        invariants: []
    },
    'thrashing-sim': {
        model: ThrashingModel,
        renderer: ThrashingRenderer,
        invariants: []
    },
    'icache-sim': {
        model: ICacheModel,
        renderer: ICacheRenderer,
        invariants: []
    },
    'decode-sim': {
        model: DecodeModel,
        renderer: DecodeRenderer,
        invariants: []
    },
    'history-sim': {
        model: HistoryModel,
        renderer: HistoryRenderer,
        invariants: []
    },
    'pathological-sim': {
        model: PathologicalModel,
        renderer: PathologicalRenderer,
        invariants: []
    },
    'side-channel-sim': {
        model: SideChannelModel,
        renderer: SideChannelRenderer,
        invariants: []
    },
    'intensity-sim': {
        model: IntensityModel,
        renderer: IntensityRenderer,
        invariants: []
    },
    'tiling-sim': {
        model: TilingModel,
        renderer: TilingRenderer,
        invariants: []
    }
};
