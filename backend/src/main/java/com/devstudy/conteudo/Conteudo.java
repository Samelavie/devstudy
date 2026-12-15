package com.devstudy.conteudo;

import com.devstudy.comum.modelo.EntidadeBase;
import com.devstudy.modulo.Modulo;
import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.time.Instant;
import java.time.LocalDate;

@Entity
@Table(name = "conteudos")
public class Conteudo extends EntidadeBase {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "modulo_id", nullable = false, updatable = false)
    private Modulo modulo;

    @Column(nullable = false, length = 200)
    private String titulo;

    @Column
    private String descricao;

    @Column
    private String textoTeoria;

    @Column
    private String conceitosImportantes;

    @Column(length = 500)
    private String urlVideo;

    @Column(length = 150)
    private String canalVideo;

    @Column
    private String observacoes;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private StatusEstudo statusTeoria = StatusEstudo.NAO_INICIADO;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private StatusEstudo statusVideo = StatusEstudo.NAO_INICIADO;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private StatusEstudo statusAnotacoes = StatusEstudo.NAO_INICIADO;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 20)
    private StatusEstudo statusPratica = StatusEstudo.NAO_INICIADO;

    @Column(nullable = false)
    private boolean concluido;

    @Column
    private LocalDate dataInicio;

    @Column
    private LocalDate dataConclusao;

    @Column
    private Instant ultimoAcessoEm;

    @Column(nullable = false)
    private int posicao;

    protected Conteudo() {
        // exigido pelo JPA
    }

    public Conteudo(Modulo modulo, String titulo, String descricao, String textoTeoria,
                    String conceitosImportantes, String urlVideo, String canalVideo,
                    String observacoes, int posicao) {
        this.modulo = modulo;
        this.titulo = titulo;
        this.descricao = descricao;
        this.textoTeoria = textoTeoria;
        this.conceitosImportantes = conceitosImportantes;
        this.urlVideo = urlVideo;
        this.canalVideo = canalVideo;
        this.observacoes = observacoes;
        this.posicao = posicao;
    }

    /** Edita apenas o texto; checkpoints e conclusao nao sao afetados. */
    public void atualizar(String titulo, String descricao, String textoTeoria,
                          String conceitosImportantes, String urlVideo, String canalVideo,
                          String observacoes) {
        this.titulo = titulo;
        this.descricao = descricao;
        this.textoTeoria = textoTeoria;
        this.conceitosImportantes = conceitosImportantes;
        this.urlVideo = urlVideo;
        this.canalVideo = canalVideo;
        this.observacoes = observacoes;
    }

    /**
     * Muda so os checkpoints informados (null = mantem). Ao iniciar o primeiro checkpoint,
     * registra a data de inicio.
     */
    public void alterarCheckpoints(StatusEstudo teoria, StatusEstudo video, StatusEstudo anotacoes,
                                   StatusEstudo pratica, LocalDate hoje, Instant agora) {
        if (teoria != null) {
            this.statusTeoria = teoria;
        }
        if (video != null) {
            this.statusVideo = video;
        }
        if (anotacoes != null) {
            this.statusAnotacoes = anotacoes;
        }
        if (pratica != null) {
            this.statusPratica = pratica;
        }
        boolean algumIniciado = statusTeoria != StatusEstudo.NAO_INICIADO
                || statusVideo != StatusEstudo.NAO_INICIADO
                || statusAnotacoes != StatusEstudo.NAO_INICIADO
                || statusPratica != StatusEstudo.NAO_INICIADO;
        if (algumIniciado && dataInicio == null) {
            this.dataInicio = hoje;
        }
        this.ultimoAcessoEm = agora;
    }

    /**
     * Conclui ou reabre o conteudo. O banco exige data_conclusao nula quando nao concluido
     * e data_conclusao >= data_inicio.
     */
    public void alterarConclusao(boolean novoConcluido, LocalDate hoje, Instant agora) {
        if (novoConcluido) {
            if (!this.concluido) {
                this.dataConclusao = hoje;
            }
            if (this.dataInicio == null) {
                this.dataInicio = hoje;
            }
        } else {
            this.dataConclusao = null;
        }
        this.concluido = novoConcluido;
        this.ultimoAcessoEm = agora;
    }

    public void definirPosicao(int posicao) {
        this.posicao = posicao;
    }

    public Modulo getModulo() {
        return modulo;
    }

    public String getTitulo() {
        return titulo;
    }

    public String getDescricao() {
        return descricao;
    }

    public String getTextoTeoria() {
        return textoTeoria;
    }

    public String getConceitosImportantes() {
        return conceitosImportantes;
    }

    public String getUrlVideo() {
        return urlVideo;
    }

    public String getCanalVideo() {
        return canalVideo;
    }

    public String getObservacoes() {
        return observacoes;
    }

    public StatusEstudo getStatusTeoria() {
        return statusTeoria;
    }

    public StatusEstudo getStatusVideo() {
        return statusVideo;
    }

    public StatusEstudo getStatusAnotacoes() {
        return statusAnotacoes;
    }

    public StatusEstudo getStatusPratica() {
        return statusPratica;
    }

    public boolean isConcluido() {
        return concluido;
    }

    public LocalDate getDataInicio() {
        return dataInicio;
    }

    public LocalDate getDataConclusao() {
        return dataConclusao;
    }

    public Instant getUltimoAcessoEm() {
        return ultimoAcessoEm;
    }

    public int getPosicao() {
        return posicao;
    }
}