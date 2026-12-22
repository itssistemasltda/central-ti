/* Central de TI · Diagnóstico guiado
   Este arquivo tem só o conteúdo: fluxogramas e respostas prontas.
   Para mudar um texto, edite aqui; a tela fica no index.html.

   FLUXOS: ini = primeira pergunta
     p (perguntas): q = pergunta, d = dica, o = [[resposta, destino], ...]
     f (resultados): c = causa provável, a = o que fazer, s = solução dita ao usuário,
                     m = resposta pronta usada, u = 1 mostra como urgente
     destino "fluxo:nome" abre outro fluxograma
   def = opção de "Apresentava qual Defeito?" no registro de manutenção */
window.DIAG={
CUIDADOS:[
 'Pergunte se o equipamento está em uso com paciente. Se estiver, combine a parada com o setor antes de desligar.',
 'Computador ligado a equipamento médico: não atualize, não formate e não troque peça sem autorização do responsável.',
 'Desligue da tomada antes de abrir. Nunca abra a fonte nem o monitor.',
 'Cheiro de queimado, fumaça, líquido ou bateria estufada: não ligue, não carregue e retire de uso.',
 'Faça e confira o backup antes de formatar ou trocar o disco.'
],
FLUXOS:[
{id:'naoliga',t:'Não liga',s:'Nenhuma reação ao apertar o botão',def:'Não ligando',ini:'a',p:{
 a:{q:'Alguma luz acende ou alguma ventoinha gira?',o:[['Sim','fluxo:semimagem'],['Não','b']]},
 b:{q:'A tomada funciona com outro aparelho?',o:[['Sim','c'],['Não','r1']]},
 c:{q:'Liga com outro cabo de força, direto na tomada?',d:'Tire filtro de linha e nobreak do caminho. No notebook, teste outro carregador compatível.',o:[['Sim','r2'],['Não','d']]},
 d:{q:'É computador de mesa ou notebook?',o:[['De mesa','e'],['Notebook','g']]},
 e:{q:'Liga com outra fonte compatível?',d:'Antes, confira a chave liga/desliga e a seleção de tensão da fonte, se houver.',o:[['Sim','r3'],['Não','r4']]},
 g:{q:'Liga depois de descarregar a energia residual?',d:'Tire o carregador, segure o botão de ligar por 30 segundos, conecte o carregador e tente de novo.',o:[['Sim','r5'],['Não','r4']]}},
 f:{
 r1:{c:'Falta de energia na tomada',a:['Ligue o equipamento em outra tomada.','Acione a manutenção predial para a tomada com defeito.'],m:'externo',x:'na tomada do setor'},
 r2:{c:'Cabo, carregador, filtro de linha ou nobreak com defeito',a:['Teste as peças uma por vez para achar a defeituosa.','Troque a peça e identifique a antiga como defeituosa.'],s:'trocamos a peça de alimentação com defeito',m:'resolvido'},
 r3:{c:'Fonte de alimentação queimada',a:['Troque por uma fonte de potência igual ou maior e compatível.','Teste o computador ligado por alguns minutos.'],s:'trocamos a fonte',m:'resolvido'},
 r4:{c:'Possível defeito na placa-mãe ou no botão de ligar',a:['Leve para a bancada.','Se tiver dados importantes, retire o disco e faça o backup em outra máquina.','Confira a garantia antes de abrir.'],m:'recolher'},
 r5:{c:'Energia residual no notebook',a:['Confira se a bateria carrega e não está estufada.','Se voltar a acontecer, leve para a bancada.'],s:'reiniciamos a parte elétrica do notebook',m:'resolvido'}}},

{id:'semimagem',t:'Liga, mas sem imagem',s:'Luzes acesas e tela preta',def:'Outros',ini:'a',p:{
 a:{q:'O monitor tem luz e está na entrada certa?',d:'Confira HDMI, VGA ou DisplayPort no botão de entrada do monitor.',o:[['Sim','b'],['Não','r1']]},
 b:{q:'Aparece imagem com outro cabo ou outro monitor?',d:'Em notebook, teste um monitor externo.',o:[['Sim','r2'],['Não','c']]},
 c:{q:'O computador tem placa de vídeo separada e o cabo está ligado na placa-mãe?',o:[['Sim','r3'],['Não','d']]},
 d:{q:'Dá imagem depois de reencaixar a memória?',d:'Fora da tomada, limpe os contatos e teste um pente por vez.',o:[['Sim','r4'],['Não','r5']]}},
 f:{
 r1:{c:'Monitor sem energia ou na entrada errada',a:['Ligue o monitor em outra tomada ou troque o cabo de força.','Selecione a entrada onde o cabo está ligado.','Se continuar sem luz, troque o monitor.'],s:'corrigimos a ligação do monitor',m:'resolvido'},
 r2:{c:'Cabo de vídeo ou tela com defeito',a:['Troque a peça que falhou no teste.'],s:'trocamos a peça com defeito',m:'resolvido'},
 r3:{c:'Cabo ligado na saída de vídeo errada',a:['Ligue o cabo na placa de vídeo.','Se não der imagem, teste a placa em outra máquina.'],s:'ligamos o monitor na saída correta',m:'resolvido'},
 r4:{c:'Mau contato ou defeito na memória',a:['Se um pente falhar em todos os slots, troque-o.','Se só um slot falhar, use outro e anote.'],s:'refizemos o encaixe da memória e testamos',m:'resolvido'},
 r5:{c:'Possível defeito em placa-mãe, placa de vídeo ou processador',a:['Anote os bipes ou as luzes de diagnóstico.','Consulte o significado no manual do modelo.','Leve para a bancada.'],m:'recolher'}}},

{id:'lento',t:'Lento ou travando',s:'Demora para abrir, congela',def:'Lentidão',ini:'a',p:{
 a:{q:'Melhora depois de reiniciar?',d:'Use a opção Reiniciar. Desligar nem sempre limpa tudo no Windows.',o:[['Sim','r1'],['Não','b']]},
 b:{q:'O disco C: tem menos de 15% livre?',o:[['Sim','r2'],['Não','c']]},
 c:{q:'No Gerenciador de Tarefas, o que fica perto de 100%?',d:'Ctrl + Shift + Esc, aba Desempenho.',o:[['Disco','d'],['Memória','r5'],['CPU','e'],['Nada','g']]},
 d:{q:'O teste de saúde do disco mostra alerta ou erro?',d:'Use um leitor de SMART, como o CrystalDiskInfo.',o:[['Sim','r3'],['Não','r4']]},
 e:{q:'O programa que usa a CPU é conhecido?',d:'Aba Processos, ordene por CPU.',o:[['Sim','r6'],['Não','fluxo:virus']]},
 g:{q:'Está quente ou com a ventoinha barulhenta?',o:[['Sim','fluxo:quente'],['Não','h']]},
 h:{q:'É lento só em um sistema ou site?',o:[['Sim','r7'],['Não','r8']]}},
 f:{
 r1:{c:'Muito tempo sem reiniciar ou atualização pendente',a:['Instale as atualizações pendentes.','Desative programas desnecessários na inicialização.','Oriente a reiniciar com frequência.'],s:'reiniciamos e ajustamos os programas da inicialização',m:'resolvido'},
 r2:{c:'Disco quase cheio',a:['Limpe temporários e, com autorização, a lixeira.','Não apague documentos do usuário.','Se continuar cheio, avalie um disco maior.'],s:'liberamos espaço no disco',m:'resolvido'},
 r3:{c:'Disco com sinal de falha',a:['Faça o backup agora.','Evite reiniciar e não rode testes pesados.','Troque o disco.'],p:'disco',m:'peca',u:1},
 r4:{c:'Disco sobrecarregado',a:['Se for HD, recomende a troca por SSD.','Se for SSD, veja qual programa usa o disco e as atualizações em andamento.'],p:'disco (troca por SSD)',m:'peca'},
 r5:{c:'Pouca memória para o uso',a:['Reduza programas na inicialização e abas abertas.','Se for constante, recomende mais memória.'],p:'memória (ampliação)',m:'peca'},
 r6:{c:'Programa consumindo o processador',a:['Feche e abra o programa de novo.','Atualize ou reinstale, com autorização.','Se for sistema do hospital, acione o suporte dele.'],s:'corrigimos o programa que sobrecarregava o computador',m:'resolvido'},
 r7:{c:'Lentidão no sistema, no site ou na rede',a:['Teste o mesmo sistema em outro computador.','Se repetir, acione o suporte do sistema ou o responsável pela rede.'],m:'externo',x:'no sistema ou na rede'},
 r8:{c:'Possível problema no Windows ou em driver',a:['Rode, como administrador: DISM /Online /Cleanup-Image /RestoreHealth','Depois rode: sfc /scannow','Atualize os drivers.','Se não resolver, avalie formatar, com backup conferido.'],s:'reparamos os arquivos do Windows',m:'resolvido'}}},

{id:'telaazul',t:'Tela azul ou não inicia',s:'Erro do Windows ou reinício sem parar',def:'Outros',ini:'a',p:{
 a:{q:'Começou depois de peça, driver ou atualização nova?',d:'Anote ou fotografe o código do erro.',o:[['Sim','r1'],['Não','b']]},
 b:{q:'O disco aparece na BIOS/UEFI?',o:[['Sim','c'],['Não','r2']]},
 c:{q:'O Windows entra em modo de segurança?',d:'Tenha a chave do BitLocker em mãos.',o:[['Sim','d'],['Não','e']]},
 d:{q:'O erro some depois do backup e do reparo?',d:'Como administrador: DISM /Online /Cleanup-Image /RestoreHealth e depois sfc /scannow.',o:[['Sim','r3'],['Não','g']]},
 e:{q:'O Reparo de Inicialização resolve?',o:[['Sim','r3'],['Não','g']]},
 g:{q:'O teste de memória ou de disco mostra erro?',d:'Diagnóstico de Memória do Windows ou MemTest86, e a saúde do disco.',o:[['Sim','r4'],['Não','r5']]}},
 f:{
 r1:{c:'Conflito com a mudança recente',a:['Desfaça a mudança, em modo de segurança se precisar.','Procure a versão correta do driver no site do fabricante.'],s:'desfizemos a mudança que causava o erro',m:'resolvido'},
 r2:{c:'Disco desconectado ou com defeito',a:['Confira o encaixe e os cabos.','Teste o disco em outra máquina.','Se não for reconhecido e tiver dados importantes, pare e avalie recuperação especializada.'],m:'recolher',u:1},
 r3:{c:'Arquivos do Windows corrompidos',a:['Reinicie duas vezes para confirmar.','Confira a saúde do disco para não voltar.'],s:'reparamos o Windows',m:'resolvido'},
 r4:{c:'Memória ou disco com defeito',a:['Faça o backup antes de tudo.','Troque a peça que falhou no teste.'],p:'memória ou disco',m:'peca',u:1},
 r5:{c:'Instalação do Windows comprometida',a:['Faça e confira o backup.','Liste os programas que o usuário usa.','Peça autorização e só então formate.'],m:'formatar'}}},

{id:'quente',t:'Esquenta ou desliga sozinho',s:'Barulho, calor, desligamentos',def:'Outros',ini:'a',p:{
 a:{q:'O barulho é de cliques vindo do HD?',o:[['Sim','r1'],['Não','b']]},
 b:{q:'Tem poeira ou saída de ar tampada?',o:[['Sim','r2'],['Não','c']]},
 c:{q:'Todas as ventoinhas giram?',o:[['Sim','d'],['Não','r3']]},
 d:{q:'O processador continua muito quente?',d:'Acima de cerca de 90 °C em uso comum já é sinal de problema. Confira o limite do modelo.',o:[['Sim','r4'],['Não','r5']]}},
 f:{
 r1:{c:'HD com falha mecânica',a:['Faça o backup agora.','Evite ligar e desligar.','Troque o disco.'],p:'disco',m:'peca',u:1},
 r2:{c:'Refrigeração prejudicada por poeira',a:['Desligue da tomada.','Limpe com ar comprimido, segurando a ventoinha parada.','Deixe espaço livre para ventilação e teste.'],s:'fizemos a limpeza interna',m:'resolvido'},
 r3:{c:'Ventoinha parada',a:['Confira o cabo da ventoinha.','Se não girar, troque.','Não deixe em uso sem refrigeração.'],p:'ventoinha',m:'peca'},
 r4:{c:'Pasta térmica seca ou dissipador mal encaixado',a:['Confira a fixação do dissipador.','Limpe e troque a pasta térmica.','Meça a temperatura de novo.'],s:'trocamos a pasta térmica',m:'resolvido'},
 r5:{c:'Possível problema de energia',a:['Teste outra tomada, sem nobreak.','Teste outra fonte ou carregador.','Se continuar desligando, leve para a bancada.'],m:'recolher'}}},

{id:'rede',t:'Sem internet ou rede',s:'Cabo, Wi-Fi ou pasta da rede',def:'Outros',ini:'a',p:{
 a:{q:'Outros computadores do setor também estão sem rede?',o:[['Sim','r1'],['Não','b']]},
 b:{q:'O cabo está com luz ou o Wi-Fi está na rede certa?',o:[['Sim','c'],['Não','r2']]},
 c:{q:'O IP começa com 169.254?',d:'Abra o CMD e digite ipconfig.',o:[['Sim','r3'],['Não','d']]},
 d:{q:'O gateway responde ao ping?',d:'No CMD: ping e o número do gateway padrão mostrado no ipconfig.',o:[['Sim','e'],['Não','r4']]},
 e:{q:'O nslookup encontra o endereço do site?',d:'No CMD: nslookup google.com',o:[['Sim','r6'],['Não','r5']]}},
 f:{
 r1:{c:'Falha geral na rede do setor',a:['Confira se o switch e o ponto de acesso têm energia.','Acione o responsável pela rede.'],m:'externo',x:'na rede do setor'},
 r2:{c:'Cabo solto, porta com defeito ou Wi-Fi errado',a:['Troque o cabo e teste outra porta.','No Wi-Fi, esqueça a rede e conecte de novo.'],s:'corrigimos a conexão',m:'resolvido'},
 r3:{c:'O computador não recebeu IP',a:['Rode: ipconfig /release','Depois: ipconfig /renew','Se o setor usa IP fixo, confirme os dados com o responsável pela rede.'],s:'corrigimos o endereço de rede',m:'resolvido'},
 r4:{c:'Placa de rede, driver, cabo ou porta do switch',a:['Reinstale o driver de rede.','Teste com um adaptador USB de rede.','Teste outra porta do switch, com o responsável.'],s:'corrigimos a conexão de rede',m:'resolvido'},
 r5:{c:'Falha de DNS',a:['Rode: ipconfig /flushdns','Confira o DNS configurado com o responsável pela rede.'],s:'corrigimos a configuração de rede',m:'resolvido'},
 r6:{c:'Problema no site, no proxy ou bloqueio de acesso',a:['Teste outro site e outro navegador.','Confira data, hora e proxy.','Se só um site falhar, acione o responsável por ele.'],m:'externo',x:'no site ou no bloqueio de acesso'}}},

{id:'impressora',t:'Impressora',s:'Não imprime ou sai manchado',def:'Outros',ini:'a',p:{
 a:{q:'Ela imprime, mas sai manchado ou falhado?',o:[['Sim','r1'],['Não','b']]},
 b:{q:'O painel mostra erro de papel, toner ou tampa?',o:[['Sim','r2'],['Não','c']]},
 c:{q:'Imprime a página de teste pelo próprio painel?',o:[['Sim','d'],['Não','r3']]},
 d:{q:'Outros computadores imprimem nela?',o:[['Sim','e'],['Não','r4']]},
 e:{q:'Tem documento preso na fila?',o:[['Sim','r5'],['Não','r6']]}},
 f:{
 r1:{c:'Toner, cilindro ou cabeça de impressão',a:['Faça a limpeza pelo painel.','Troque o toner ou o cilindro e imprima um teste.'],s:'fizemos a limpeza e testamos a impressão',m:'resolvido'},
 r2:{c:'Papel preso, toner ou tampa aberta',a:['Desligue antes de tirar o papel e puxe sem força.','Cuidado: o fusor pode estar quente.','Reponha o papel ou o toner.'],s:'corrigimos o erro mostrado no painel',m:'resolvido'},
 r3:{c:'Defeito na própria impressora',a:['Confira se ela é alugada ou está na garantia.','Acione a assistência.','Indique outra impressora ao setor.'],m:'externo',x:'na impressora, que depende da assistência'},
 r4:{c:'Impressora fora da rede ou com IP trocado',a:['Confira o cabo ou o Wi-Fi da impressora.','Compare o IP do painel com o da porta no Windows.'],s:'corrigimos a conexão da impressora',m:'resolvido'},
 r5:{c:'Fila de impressão travada',a:['Cancele os documentos presos.','Reinicie o serviço Spooler de Impressão. Avise antes: outros trabalhos podem ser perdidos.'],s:'limpamos a fila de impressão',m:'resolvido'},
 r6:{c:'Configuração ou driver neste computador',a:['Defina a impressora correta como padrão.','Desmarque "Usar impressora offline".','Reinstale o driver.'],s:'corrigimos a configuração da impressora',m:'resolvido'}}},

{id:'virus',t:'Suspeita de vírus',s:'Pop-ups, arquivos estranhos',def:'Outros',ini:'a',p:{
 a:{q:'Os arquivos não abrem, mudaram de nome ou há pedido de resgate?',o:[['Sim','r1'],['Não','b']]},
 b:{q:'Alguém digitou a senha em uma página suspeita?',o:[['Sim','r2'],['Não','c']]},
 c:{q:'Tem pop-ups, programas estranhos ou antivírus desligado?',o:[['Sim','d'],['Não','r5']]},
 d:{q:'O antivírus removeu tudo e o problema sumiu?',d:'Tire da rede e rode a verificação completa e a offline.',o:[['Sim','r3'],['Não','r4']]}},
 f:{
 r1:{c:'Possível ransomware',a:['Tire da rede agora: cabo e Wi-Fi.','Não formate, não pague e não conecte o backup.','Fotografe a mensagem e acione o responsável pela segurança.','Confira se outros computadores têm o mesmo sinal.'],m:'seguranca',u:1},
 r2:{c:'Senha possivelmente exposta',a:['Troque a senha usando outro computador.','Avise o responsável pela segurança.','Depois rode o antivírus completo neste computador.'],m:'seguranca',u:1},
 r3:{c:'Programa malicioso removido',a:['Atualize o Windows e o antivírus.','Remova extensões estranhas do navegador.','Só então devolva à rede.'],s:'removemos o programa malicioso',m:'resolvido'},
 r4:{c:'Infecção persistente',a:['Mantenha fora da rede.','Faça backup só dos documentos, já verificados.','Peça autorização e formate.'],m:'formatar',u:1},
 r5:{c:'Sem sinal claro de vírus',a:['Rode uma verificação completa por garantia.','Se a queixa for lentidão, use o fluxograma Lento ou travando.'],s:'verificamos o computador e não encontramos ameaças',m:'resolvido'}}},

{id:'usb',t:'Teclado, mouse ou USB',s:'Não responde ou falha',def:'Outros',ini:'a',p:{
 a:{q:'Funciona em outra porta USB?',d:'Se for sem fio, troque a pilha e reconecte o receptor antes.',o:[['Sim','r1'],['Não','b']]},
 b:{q:'Funciona em outro computador?',o:[['Sim','r3'],['Não','r2']]}},
 f:{
 r1:{c:'Porta USB com defeito',a:['Use outra porta.','Identifique a porta ruim e registre.'],s:'mudamos o aparelho de porta',m:'resolvido'},
 r2:{c:'Aparelho com defeito',a:['Troque o teclado, mouse ou aparelho.'],s:'trocamos o aparelho com defeito',m:'resolvido'},
 r3:{c:'Driver ou controle USB do computador',a:['No Gerenciador de Dispositivos, desinstale o aparelho e reinicie.','Atualize o driver do chipset.','Se nenhuma porta funcionar, leve para a bancada.'],s:'corrigimos o reconhecimento do aparelho',m:'resolvido'}}}
],
/* {causa} {solucao} {peca} {onde} são preenchidos pelo resultado; o que está em [colchetes] o técnico completa */
RESPOSTAS:[
{id:'inicio',t:'Recebemos o chamado',x:'Olá! Recebemos seu chamado sobre [problema] e vamos verificar. O equipamento está sendo usado no atendimento agora?'},
{id:'info',t:'Pedir informações',x:'Olá! Para agilizar, me informe o setor, o número do patrimônio e a mensagem que aparece na tela. Se enviar foto, cuide para não aparecer dado de paciente.'},
{id:'resolvido',t:'Resolvido',x:'Olá! O problema em [equipamento] foi resolvido. A causa foi: {causa}. O que fizemos: {solucao}. Se voltar a acontecer, avise a gente.'},
{id:'recolher',t:'Levar para a bancada',x:'Olá! Vamos precisar levar [equipamento] para a bancada. Suspeita: {causa}. Há algum arquivo salvo só nele? A previsão de retorno é [prazo].'},
{id:'peca',t:'Aguardando peça',x:'Olá! Identificamos em [equipamento]: {causa}. Peça necessária: {peca}, com previsão para [data]. Enquanto isso, [alternativa].'},
{id:'formatar',t:'Precisa formatar',x:'Olá! Será preciso reinstalar o sistema de [equipamento]. Quais arquivos e programas você usa nele? Só começaremos depois do backup conferido e da sua autorização.'},
{id:'externo',t:'Problema externo',x:'Olá! Verificamos [equipamento] e a falha está {onde}. Já encaminhamos para [responsável] e avisaremos quando houver retorno.'},
{id:'seguranca',t:'Alerta de segurança',x:'Olá! Por segurança, não use [equipamento] e não conecte pen drive nele. Estamos verificando uma possível ameaça. Se você digitou alguma senha em página suspeita, troque-a usando outro computador e nos avise.'},
{id:'semconserto',t:'Sem conserto viável',x:'Olá! O reparo de [equipamento] não é recomendado porque [motivo]. Sugerimos a substituição e vamos registrar o laudo.'},
{id:'preventiva',t:'Aviso de preventiva',x:'Olá! Faremos a manutenção preventiva de [equipamento] em [data e hora]. Ele ficará parado por cerca de [tempo]. Esse horário atende o setor?'}
]};
