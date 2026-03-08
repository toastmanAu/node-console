// rpc-defs.js — All supported RPC calls for Bitcoin and CKB
// Each call has: method, description, params (name, type, required, placeholder)

export const RPC_DEFS = {
  bitcoin: {
    label: 'Bitcoin',
    color: '#f7931a',
    groups: {
      'Blockchain': [
        { method: 'getblockchaininfo', desc: 'General blockchain state', params: [] },
        { method: 'getblockcount', desc: 'Current block height', params: [] },
        { method: 'getbestblockhash', desc: 'Hash of the latest block', params: [] },
        { method: 'getblock', desc: 'Block data by hash', params: [
          { name: 'blockhash', type: 'string', required: true, placeholder: '000000000019d6...' },
          { name: 'verbosity', type: 'number', required: false, placeholder: '1 (0=hex, 1=json, 2=full)' },
        ]},
        { method: 'getblockhash', desc: 'Block hash at given height', params: [
          { name: 'height', type: 'number', required: true, placeholder: '800000' },
        ]},
        { method: 'getblockheader', desc: 'Block header by hash', params: [
          { name: 'blockhash', type: 'string', required: true, placeholder: '000000000019d6...' },
          { name: 'verbose', type: 'boolean', required: false, placeholder: 'true' },
        ]},
        { method: 'getblockstats', desc: 'Stats for a block', params: [
          { name: 'hash_or_height', type: 'string|number', required: true, placeholder: '800000 or hash' },
        ]},
        { method: 'getchaintips', desc: 'All known chain tips', params: [] },
        { method: 'getdifficulty', desc: 'Current mining difficulty', params: [] },
        { method: 'getmempoolinfo', desc: 'Mempool state', params: [] },
        { method: 'getrawmempool', desc: 'All txids in mempool', params: [
          { name: 'verbose', type: 'boolean', required: false, placeholder: 'false' },
        ]},
        { method: 'gettxout', desc: 'UTXO details', params: [
          { name: 'txid', type: 'string', required: true, placeholder: 'txid...' },
          { name: 'n', type: 'number', required: true, placeholder: '0' },
          { name: 'include_mempool', type: 'boolean', required: false, placeholder: 'true' },
        ]},
      ],
      'Network': [
        { method: 'getnetworkinfo', desc: 'Network and version info', params: [] },
        { method: 'getpeerinfo', desc: 'Connected peers', params: [] },
        { method: 'getconnectioncount', desc: 'Number of connections', params: [] },
        { method: 'getnettotals', desc: 'Total bytes sent/received', params: [] },
        { method: 'getaddednodeinfo', desc: 'Added nodes', params: [] },
        { method: 'ping', desc: 'Ping all peers', params: [] },
      ],
      'Transactions': [
        { method: 'getrawtransaction', desc: 'Raw transaction data', params: [
          { name: 'txid', type: 'string', required: true, placeholder: 'txid...' },
          { name: 'verbose', type: 'boolean', required: false, placeholder: 'true' },
        ]},
        { method: 'decoderawtransaction', desc: 'Decode a raw tx hex', params: [
          { name: 'hexstring', type: 'string', required: true, placeholder: 'raw hex...' },
        ]},
        { method: 'sendrawtransaction', desc: 'Broadcast a raw tx', params: [
          { name: 'hexstring', type: 'string', required: true, placeholder: 'raw hex...' },
        ]},
        { method: 'getmempoolentry', desc: 'Mempool entry for txid', params: [
          { name: 'txid', type: 'string', required: true, placeholder: 'txid...' },
        ]},
      ],
      'Mining': [
        { method: 'getmininginfo', desc: 'Mining statistics', params: [] },
        { method: 'getnetworkhashps', desc: 'Estimated network hash rate', params: [
          { name: 'nblocks', type: 'number', required: false, placeholder: '120' },
        ]},
        { method: 'getblocktemplate', desc: 'Block template for mining', params: [] },
      ],
    },
  },

  ckb: {
    label: 'CKB (Nervos)',
    color: '#00d4aa',
    groups: {
      'Chain': [
        { method: 'get_tip_header', desc: 'Latest block header', params: [] },
        { method: 'get_tip_block_number', desc: 'Latest block number', params: [] },
        { method: 'get_current_epoch', desc: 'Current epoch info', params: [] },
        { method: 'get_blockchain_info', desc: 'Chain state and sync info', params: [] },
        { method: 'get_header', desc: 'Block header by hash', params: [
          { name: 'block_hash', type: 'string', required: true, placeholder: '0x...' },
        ]},
        { method: 'get_header_by_number', desc: 'Block header by number', params: [
          { name: 'block_number', type: 'string', required: true, placeholder: '0x1a2b3c' },
        ]},
        { method: 'get_block', desc: 'Full block by hash', params: [
          { name: 'block_hash', type: 'string', required: true, placeholder: '0x...' },
          { name: 'verbosity', type: 'string', required: false, placeholder: '0x2' },
        ]},
        { method: 'get_block_by_number', desc: 'Full block by number', params: [
          { name: 'block_number', type: 'string', required: true, placeholder: '0x1a2b3c' },
        ]},
        { method: 'get_epoch_by_number', desc: 'Epoch info by number', params: [
          { name: 'epoch_number', type: 'string', required: true, placeholder: '0x0' },
        ]},
      ],
      'Transaction': [
        { method: 'get_transaction', desc: 'Transaction by hash', params: [
          { name: 'tx_hash', type: 'string', required: true, placeholder: '0x...' },
        ]},
        { method: 'send_transaction', desc: 'Broadcast a transaction', params: [
          { name: 'transaction', type: 'object', required: true, placeholder: '{"version":"0x0",...}' },
          { name: 'outputs_validator', type: 'string', required: false, placeholder: '"passthrough"' },
        ]},
        { method: 'test_tx_pool_accept', desc: 'Test if tx would be accepted', params: [
          { name: 'tx', type: 'object', required: true, placeholder: '{...}' },
        ]},
      ],
      'Pool': [
        { method: 'tx_pool_info', desc: 'Transaction pool status', params: [] },
        { method: 'get_raw_tx_pool', desc: 'Raw tx pool contents', params: [
          { name: 'verbose', type: 'boolean', required: false, placeholder: 'false' },
        ]},
        { method: 'clear_tx_pool', desc: 'Clear the tx pool', params: [] },
      ],
      'Network': [
        { method: 'local_node_info', desc: 'This node info', params: [] },
        { method: 'get_peers', desc: 'Connected peers', params: [] },
        { method: 'get_banned_addresses', desc: 'Banned address list', params: [] },
        { method: 'sync_state', desc: 'Sync progress', params: [] },
        { method: 'ping_peers', desc: 'Ping all peers', params: [] },
      ],
      'Cell': [
        { method: 'get_live_cell', desc: 'Live cell by outpoint', params: [
          { name: 'out_point', type: 'object', required: true, placeholder: '{"tx_hash":"0x...","index":"0x0"}' },
          { name: 'with_data', type: 'boolean', required: false, placeholder: 'true' },
        ]},
        { method: 'get_cells_capacity', desc: 'Total capacity of cells matching lock', params: [
          { name: 'search_key', type: 'object', required: true, placeholder: '{"script":{...},"script_type":"lock"}' },
        ]},
      ],
      'Stats': [
        { method: 'get_deployments_info', desc: 'Soft fork deployment status', params: [] },
        { method: 'estimate_cycles', desc: 'Estimate cycles for tx', params: [
          { name: 'transaction', type: 'object', required: true, placeholder: '{...}' },
        ]},
      ],
    },
  },
};
