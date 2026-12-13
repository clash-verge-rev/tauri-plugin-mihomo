'use strict';

var core = require('@tauri-apps/api/core');

// ======================= functions =======================
/**
 * 更新控制器地址
 * @param controller 控制器地址, 例如：127.0.0.1:9090
 */
async function updateController(controller) {
    const [host, portStr] = controller.trim().split(":");
    const port = parseInt(portStr);
    await core.invoke("plugin:mihomo|update_controller", { host, port });
}
/**
 * 更新控制器的密钥
 * @param secret 控制器的密钥
 */
async function updateSecret(secret) {
    await core.invoke("plugin:mihomo|update_secret", { secret });
}
/**
 * 获取 Mihomo 版本信息
 */
async function getVersion() {
    return await core.invoke("plugin:mihomo|get_version");
}
/**
 * 清除 FakeIP 缓存
 */
async function flushFakeIp() {
    await core.invoke("plugin:mihomo|flush_fakeip");
}
/**
 * 清除 DNS 缓存
 */
async function flushDNS() {
    await core.invoke("plugin:mihomo|flush_dns");
}
// connections
/**
 * 获取所有连接信息
 * @returns 所有连接信息
 */
async function getConnections() {
    return await core.invoke("plugin:mihomo|get_connections");
}
/**
 * 关闭所有连接
 */
async function closeAllConnections() {
    await core.invoke("plugin:mihomo|close_all_connections");
}
/**
 * 关闭指定连接
 * @param connectionId 连接 ID
 */
async function closeConnection(connectionId) {
    await core.invoke("plugin:mihomo|close_connection", { connectionId });
}
// groups
/**
 * 获取所有代理组信息
 * @returns 所有代理组信息
 */
async function getGroups() {
    return await core.invoke("plugin:mihomo|get_groups");
}
/**
 * 获取指定代理组信息
 * @param groupName 代理组名称
 * @returns 指定代理组信息
 */
async function getGroupByName(groupName) {
    return await core.invoke("plugin:mihomo|get_group_by_name", {
        groupName,
    });
}
/**
 * 对指定代理组进行延迟测试
 *
 * 注：返回值中不包含超时的节点
 * @param groupName 代理组名称
 * @param testUrl 测试 url
 * @param timeout 超时时间（毫秒）
 * @param keepFixed 是否保留已固定的节点, 默认 false
 * @returns 代理组中代理节点的延迟，返回数据中无超时节点的数据
 */
async function delayGroup(groupName, testUrl, timeout, keepFixed = false) {
    return await core.invoke("plugin:mihomo|delay_group", {
        groupName,
        testUrl,
        timeout,
        keepFixed,
    });
}
// providers
/**
 * 获取所有代理提供者信息
 * @returns 所有代理提供者信息
 */
async function getProxyProviders() {
    return await core.invoke("plugin:mihomo|get_proxy_providers");
}
/**
 * 获取指定的代理提供者信息
 * @param providerName 代理提供者名称
 * @returns 代理提供者信息
 */
async function getProxyProviderByName(providerName) {
    return await core.invoke("plugin:mihomo|get_proxy_provider_by_name", { providerName });
}
/**
 * 更新代理提供者信息
 * @param providerName 代理提供者名称
 */
async function updateProxyProvider(providerName) {
    await core.invoke("plugin:mihomo|update_proxy_provider", {
        providerName,
    });
}
/**
 * 对指定的代理提供者进行健康检查
 * @param providerName 代理提供者名称
 */
async function healthcheckProxyProvider(providerName) {
    await core.invoke("plugin:mihomo|healthcheck_proxy_provider", {
        providerName,
    });
}
/**
 * 对指定代理提供者下的指定节点（非代理组）进行健康检查, 并返回新的延迟信息
 * @param providerName 代理提供者名称
 * @param proxyName 代理节点名称 (非代理组)
 * @param testUrl 测试 url
 * @param timeout 超时时间
 * @returns 该代理节点的延迟
 */
async function healthcheckNodeInProvider(providerName, proxyName, testUrl, timeout) {
    return await core.invoke("plugin:mihomo|healthcheck_node_in_provider", {
        providerName,
        proxyName,
        testUrl,
        timeout,
    });
}
// proxies
/**
 * 获取所有代理信息
 * @returns 所有代理信息
 */
async function getProxies() {
    return await core.invoke("plugin:mihomo|get_proxies");
}
/**
 * 获取指定代理信息
 * @param proxyName 代理名称
 * @returns 代理信息
 */
async function getProxyByName(proxyName) {
    return await core.invoke("plugin:mihomo|get_proxy_by_name", {
        proxiesName: proxyName,
    });
}
/**
 * 为指定代理选择节点
 *
 * 一般为指定代理组下使用指定的代理节点 【代理组/节点】
 * @param groupName 代理组名称
 * @param node 代理节点
 */
async function selectNodeForGroup(groupName, node) {
    await core.invoke("plugin:mihomo|select_node_for_group", {
        groupName,
        node,
    });
}
/**
 * 指定代理组下不再使用固定的代理节点
 *
 * 一般用于自动选择的代理组（例如：URLTest 类型的代理组）下的节点
 * @param groupName 代理组名称
 */
async function unfixedProxy(groupName) {
    await core.invoke("plugin:mihomo|unfixed_proxy", {
        groupName,
    });
}
/**
 * 对指定代理进行延迟测试
 *
 * 一般用于代理节点的延迟测试，也可传代理组名称（只会测试代理组下选中的代理节点）
 * @param proxyName 代理节点名称
 * @param testUrl 测试 url
 * @param timeout 超时时间
 * @returns 该代理节点的延迟信息
 */
async function delayProxyByName(proxyName, testUrl, timeout) {
    return await core.invoke("plugin:mihomo|delay_proxy_by_name", {
        proxyName,
        testUrl,
        timeout,
    });
}
// rules
/**
 * 获取所有规则信息
 * @returns 所有规则信息
 */
async function getRules() {
    return await core.invoke("plugin:mihomo|get_rules");
}
/**
 * 获取所有规则提供者信息
 * @returns 所有规则提供者信息
 */
async function getRuleProviders() {
    return await core.invoke("plugin:mihomo|get_rule_providers");
}
/**
 * 更新规则提供者信息
 * @param providerName 规则提供者名称
 */
async function updateRuleProvider(providerName) {
    await core.invoke("plugin:mihomo|update_rule_provider", {
        providerName,
    });
}
// runtime config
/**
 * 获取基础配置
 * @returns 基础配置
 */
async function getBaseConfig() {
    return await core.invoke("plugin:mihomo|get_base_config");
}
/**
 * 重新加载配置
 * @param force 强制更新
 * @param configPath 配置文件路径
 */
async function reloadConfig(force, configPath) {
    await core.invoke("plugin:mihomo|reload_config", {
        force,
        configPath,
    });
}
/**
 * 更改基础配置
 * @param data 基础配置更改后的内容, 例如：{"tun": {"enabled": true}}
 */
async function patchBaseConfig(data) {
    await core.invoke("plugin:mihomo|patch_base_config", {
        data,
    });
}
/**
 * 更新 Geo
 */
async function updateGeo() {
    await core.invoke("plugin:mihomo|update_geo");
}
/**
 * 重启核心
 */
async function restart() {
    await core.invoke("plugin:mihomo|restart");
}
// upgrade
/**
 * 升级核心，将当前运行中的核心升级到选择的通道的最新版
 * @param channel 升级通道, 默认 auto
 *    - release: 稳定版
 *    - alpha: 测试版
 *    - auto: 根据当前运行的核心版本自动选择升级通道
 * @param force 是否强制升级，默认 false
 *    - false: 若当前版本为最新版，返回当前为最新版的错误，不再执行升级操作, 否则下载最新版，覆盖升级
 *    - true: 直接下载最新版，强制覆盖升级
 */
async function upgradeCore(channel = "auto", force = false) {
    await core.invoke("plugin:mihomo|upgrade_core", { channel, force });
}
/**
 * 更新 UI
 */
async function upgradeUi() {
    await core.invoke("plugin:mihomo|upgrade_ui");
}
/**
 * 更新 Geo
 */
async function upgradeGeo() {
    await core.invoke("plugin:mihomo|upgrade_geo");
}
/**
 * 清除 Rust 侧中所有的 WebSocket 连接
 */
async function clearAllWsConnections() {
    await core.invoke("plugin:mihomo|clear_all_ws_connections");
}
function notify(listeners, data) {
    for (const listener of listeners) {
        try {
            listener(data);
        }
        catch (error) {
            // Tauri advances the channel sequence only after the callback returns.
            console.error("Mihomo WebSocket listener failed", error);
        }
    }
}
/** All listeners share the same frame; treat nested data as read-only. */
class MihomoWebSocket {
    constructor(id, addListener, addErrorListener, clearListeners) {
        this.id = id;
        this.addListener = addListener;
        this.addErrorListener = addErrorListener;
        this.clearListeners = clearListeners;
        this.closed = false;
    }
    static async open(command, args = {}) {
        const listeners = new Set();
        const errors = new Set();
        let pendingError;
        let closed = false;
        const onMessage = new core.Channel((message) => {
            if (closed)
                return;
            if (typeof message === "string") {
                if (!errors.size && message.startsWith("Websocket error")) {
                    pendingError = message;
                }
                notify(errors, message);
            }
            else if (message && typeof message === "object" && !Array.isArray(message)) {
                if (command === "ws_connections_count" &&
                    (!("count" in message) || typeof message.count !== "number"))
                    return;
                notify(listeners, message);
            }
        });
        const id = await core.invoke(`plugin:mihomo|${command}`, {
            ...args,
            onMessage,
        });
        const instance = new MihomoWebSocket(id, (cb) => {
            listeners.add(cb);
            return () => {
                listeners.delete(cb);
            };
        }, (cb) => {
            errors.add(cb);
            if (pendingError !== undefined) {
                const error = pendingError;
                pendingError = undefined;
                notify(errors, error);
            }
            return () => {
                errors.delete(cb);
            };
        }, () => {
            closed = true;
            listeners.clear();
            errors.clear();
            pendingError = undefined;
        });
        MihomoWebSocket.instances.add(instance);
        return instance;
    }
    /**
     * 创建一个新的 WebSocket 连接，用于 Mihomo 的流量监控
     * @returns WebSocket 实例
     */
    static async connect_traffic() {
        return MihomoWebSocket.open("ws_traffic");
    }
    /**
     * 创建一个新的 WebSocket 连接，用于 Mihomo 的内存监控
     * @returns WebSocket 实例
     */
    static async connect_memory() {
        return MihomoWebSocket.open("ws_memory");
    }
    /**
     * 创建一个新的 WebSocket 连接，用于 Mihomo 的连接监控
     * @returns WebSocket 实例
     */
    static async connect_connections() {
        return MihomoWebSocket.open("ws_connections");
    }
    /** Subscribe to active connection counts without full snapshots. */
    static async connect_connections_count() {
        return MihomoWebSocket.open("ws_connections_count");
    }
    /**
     * 创建一个新的 WebSocket 连接，用于 Mihomo 的日志监控
     * @returns WebSocket 实例
     */
    static async connect_logs(level) {
        return MihomoWebSocket.open("ws_logs", { level });
    }
    /**
     * 关闭 WebSocket 连接
     */
    async close() {
        if (this.closed)
            return;
        this.closed = true;
        // 立即断开 JS 强引用，不等待 IPC
        this.clearListeners();
        MihomoWebSocket.instances.delete(this);
        try {
            await core.invoke("plugin:mihomo|ws_disconnect", {
                id: this.id,
                forceTimeout: 1000,
            });
        }
        catch { }
    }
    /**
     * 清理全部的 websocket 连接资源
     */
    static async cleanupAll() {
        await Promise.all(Array.from(MihomoWebSocket.instances).map((instance) => instance.close()));
        MihomoWebSocket.instances.clear();
        await clearAllWsConnections();
    }
    // 用于开发中分析
    static async get_all_instances() {
        return Array.from(MihomoWebSocket.instances);
    }
}
MihomoWebSocket.instances = new Set();

exports.MihomoWebSocket = MihomoWebSocket;
exports.clearAllWsConnections = clearAllWsConnections;
exports.closeAllConnections = closeAllConnections;
exports.closeConnection = closeConnection;
exports.delayGroup = delayGroup;
exports.delayProxyByName = delayProxyByName;
exports.flushDNS = flushDNS;
exports.flushFakeIp = flushFakeIp;
exports.getBaseConfig = getBaseConfig;
exports.getConnections = getConnections;
exports.getGroupByName = getGroupByName;
exports.getGroups = getGroups;
exports.getProxies = getProxies;
exports.getProxyByName = getProxyByName;
exports.getProxyProviderByName = getProxyProviderByName;
exports.getProxyProviders = getProxyProviders;
exports.getRuleProviders = getRuleProviders;
exports.getRules = getRules;
exports.getVersion = getVersion;
exports.healthcheckNodeInProvider = healthcheckNodeInProvider;
exports.healthcheckProxyProvider = healthcheckProxyProvider;
exports.patchBaseConfig = patchBaseConfig;
exports.reloadConfig = reloadConfig;
exports.restart = restart;
exports.selectNodeForGroup = selectNodeForGroup;
exports.unfixedProxy = unfixedProxy;
exports.updateController = updateController;
exports.updateGeo = updateGeo;
exports.updateProxyProvider = updateProxyProvider;
exports.updateRuleProvider = updateRuleProvider;
exports.updateSecret = updateSecret;
exports.upgradeCore = upgradeCore;
exports.upgradeGeo = upgradeGeo;
exports.upgradeUi = upgradeUi;
